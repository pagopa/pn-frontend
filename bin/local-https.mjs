import { execFileSync } from 'node:child_process';
import { X509Certificate, createPrivateKey } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createSecureContext } from 'node:tls';

const CERTIFICATE_ROOT = path.join(os.homedir(), '.pn-local-https', 'certificates');
const RENEWAL_MARGIN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const IS_WIN = process.platform === 'win32';

/**
 * @typedef {Object} CertificatePaths
 * @property {string} directory
 * @property {string} cert
 * @property {string} key
 */

/**
 * @typedef {Object} HttpsOptions
 * @property {string} cert
 * @property {string} key
 */

/**
 * Resolves the local certificate paths for the given host.
 *
 * @param {string} host
 * @returns {CertificatePaths}
 */
const getCertificatePaths = (host) => {
  const directory = path.join(CERTIFICATE_ROOT, host);

  return {
    directory,
    cert: path.join(directory, 'cert.pem'),
    key: path.join(directory, 'key.pem'),
  };
};

/**
 * Creates the certificate directory and enforces restrictive permissions
 * on the directory and existing private key on Unix-like systems.
 *
 * @param {CertificatePaths} paths
 */
const ensureCertificatePermissions = (paths) => {
  fs.mkdirSync(paths.directory, { recursive: true, mode: 0o700 });

  if (!IS_WIN) {
    fs.chmodSync(paths.directory, 0o700);

    if (fs.existsSync(paths.key)) {
      fs.chmodSync(paths.key, 0o600);
    }
  }
};

/**
 * Checks the certificate hostname, validity period and private key
 * correspondence, taking the renewal margin into account.
 *
 * @param {string} host
 * @param {string} certPath
 * @param {string} keyPath
 * @returns {boolean}
 */
const isCertificateValid = (host, certPath, keyPath) => {
  if (!fs.existsSync(certPath) || !fs.existsSync(keyPath)) {
    return false;
  }

  try {
    const certificate = new X509Certificate(fs.readFileSync(certPath));
    const privateKey = createPrivateKey(fs.readFileSync(keyPath));
    const now = Date.now();

    return (
      now >= Date.parse(certificate.validFrom) &&
      now + RENEWAL_MARGIN_MS < Date.parse(certificate.validTo) &&
      Boolean(certificate.checkHost(host)) &&
      certificate.checkPrivateKey(privateKey)
    );
  } catch {
    return false;
  }
};

/**
 * Generates a certificate and private key using mkcert.
 *
 * @param {string} host
 * @param {CertificatePaths} paths
 */
const generateCertificate = (host, paths) => {
  execFileSync('mkcert', ['-cert-file', paths.cert, '-key-file', paths.key, '--', host], {
    stdio: 'inherit',
  });
  if (!IS_WIN) {
    fs.chmodSync(paths.key, 0o600);
  }
};

/**
 * Retrieves or generates local HTTPS credentials for the given host.
 *
 * @param {string} host
 * @returns {HttpsOptions | undefined}
 */
const getLocalHttpsOptions = (host) => {
  try {
    if (!/^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/i.test(host)) {
      throw new Error('Invalid hostname.');
    }

    const paths = getCertificatePaths(host);

    ensureCertificatePermissions(paths);

    if (!isCertificateValid(host, paths.cert, paths.key)) {
      generateCertificate(host, paths);
    }

    return {
      cert: fs.readFileSync(paths.cert, 'utf8'),
      key: fs.readFileSync(paths.key, 'utf8'),
    };
  } catch (error) {
    const causeMessage = error instanceof Error ? error.message : String(error);

    console.warn(
      `\n⚠️  [local-https] Unable to generate a trusted HTTPS certificate for "${host}".\n` +
        `The dev server will use Vite basic SSL fallback.\n` +
        `Cause: ${causeMessage}\n`
    );

    return undefined;
  }
};

/**
 * Retrieves HTTPS credentials for all requested hosts and configures
 * SNI when multiple hostnames are required.
 * @param {string[]} hosts
 * @returns {import('node:https').ServerOptions | undefined}
 */
const getMultiHostHttpsOptions = (hosts) => {
  try {
    const certificates = new Map();

    for (const host of hosts) {
      const https = getLocalHttpsOptions(host);

      if (!https) {
        return undefined;
      }

      certificates.set(host, https);
    }

    const defaultHttps = certificates.get(hosts[0]);

    if (hosts.length === 1) {
      return defaultHttps;
    }

    const contexts = new Map();

    for (const [host, https] of certificates) {
      contexts.set(host, createSecureContext(https));
    }

    return {
      ...defaultHttps,
      SNICallback: (servername, callback) => {
        callback(null, contexts.get(servername.toLowerCase()) ?? contexts.get(hosts[0]));
      },
    };
  } catch (error) {
    const causeMessage = error instanceof Error ? error.message : String(error);

    console.warn(
      `\n⚠️  [local-https] Unable to configure trusted HTTPS for "${hosts.join(', ')}".\n` +
        `The dev server will use Vite basic SSL fallback.\n` +
        `Cause: ${causeMessage}\n`
    );

    return undefined;
  }
};

/**
 * Resolves the local HTTPS configuration and fallback strategy
 * for the current Vite command and mode.
 * @param {{
 *   command: 'serve' | 'build',
 *   mode: string,
 *   host?: string,
 *   additionalHosts?: string[]
 * }} config
 * @returns {{
 *   host: string,
 *   https: import('node:https').ServerOptions | undefined,
 *   useBasicSslFallback: boolean
 * }}
 */
export const getLocalHttpsConfig = ({
  command,
  mode,
  host: configuredHost,
  additionalHosts = [],
}) => {
  const host = configuredHost?.trim() || 'localhost';
  const shouldConfigureHttps = command === 'serve' && mode !== 'test';

  const hosts = [
    ...new Set(
      [host, ...additionalHosts].map((hostname) => hostname.trim().toLowerCase()).filter(Boolean)
    ),
  ];

  const https = shouldConfigureHttps ? getMultiHostHttpsOptions(hosts) : undefined;
  const useBasicSslFallback = shouldConfigureHttps && !https;

  return { host, https, useBasicSslFallback };
};
