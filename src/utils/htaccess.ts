import fs from 'node:fs';
import path from 'node:path';
import { STATIC_ROUTES } from './routes';

export interface RedirectRule {
  source_path: string;
  http_status: 301 | 410;
  target_path: string | null;
  reason: string;
  has_equivalent_replacement?: boolean;
}

export interface RedirectsManifest {
  redirects: RedirectRule[];
}

const DISALLOWED_GENERIC_301_TARGETS = new Set<string>([
  '/',
  '/en/',
  '/hi/',
  '/hinglish/',
  ...Object.values(STATIC_ROUTES).flatMap((r) => Object.values(r)),
]);

export function validateRedirectsManifest(manifest: RedirectsManifest): void {
  const seenSources = new Set<string>();
  for (const rule of manifest.redirects) {
    if (!rule.source_path.startsWith('/')) {
      throw new Error(`Redirect source_path must start with '/': ${rule.source_path}`);
    }
    if (seenSources.has(rule.source_path)) {
      throw new Error(`Duplicate redirect source_path: ${rule.source_path}`);
    }
    seenSources.add(rule.source_path);

    if (rule.http_status === 301) {
      if (!rule.has_equivalent_replacement || !rule.target_path) {
        throw new Error(
          `301 redirect for ${rule.source_path} requires has_equivalent_replacement=true and a valid target_path; otherwise use 410`
        );
      }
      if (!rule.target_path.startsWith('/')) {
        throw new Error(`301 target_path must start with '/': ${rule.target_path}`);
      }
      if (rule.target_path === rule.source_path) {
        throw new Error(`Redirect loop detected: ${rule.source_path} -> ${rule.target_path}`);
      }
      if (DISALLOWED_GENERIC_301_TARGETS.has(rule.target_path)) {
        throw new Error(
          `Disallowed 301 target ${rule.target_path} for ${rule.source_path}: never redirect withdrawn listings to homepage or generic category hubs; use 410`
        );
      }
    } else if (rule.http_status !== 410) {
      throw new Error(`Unsupported redirect status ${rule.http_status} for ${rule.source_path}`);
    }
  }
}

function escapeRegexPath(urlPath: string): string {
  const trimmed = urlPath.replace(/^\/+/, '').replace(/\/+$/, '');
  return trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function renderHtaccess(manifest: RedirectsManifest): string {
  validateRedirectsManifest(manifest);

  const redirectLines: string[] = [];
  for (const rule of manifest.redirects) {
    const pattern = escapeRegexPath(rule.source_path);
    if (rule.http_status === 301 && rule.target_path) {
      redirectLines.push(`# ${rule.reason}`);
      redirectLines.push(`RewriteRule ^${pattern}/?$ ${rule.target_path} [R=301,L]`);
    } else if (rule.http_status === 410) {
      redirectLines.push(`# ${rule.reason}`);
      redirectLines.push(`RewriteRule ^${pattern}/?$ - [G,L]`);
    }
  }

  const redirectsBlock =
    redirectLines.length > 0
      ? `\n# Generated lifecycle redirects from src/data/redirects.json\n${redirectLines.join('\n')}\n`
      : '\n# Generated lifecycle redirects from src/data/redirects.json (currently empty)\n';

  return `# Static Apache / LiteSpeed configuration for PropertiesInDehradun.in
# Do NOT deploy until owner explicitly authorizes production deployment.
# Canonical host locked (OD-03): https://propertiesindehradun.in/ (apex without www).

RewriteEngine On

# Redirect www.propertiesindehradun.in (HTTP or HTTPS) directly to canonical apex HTTPS in 1 hop
RewriteCond %{HTTP_HOST} ^www\\.propertiesindehradun\\.in$ [NC]
RewriteRule ^ https://propertiesindehradun.in%{REQUEST_URI} [L,R=301]

# Force HTTPS on canonical apex host
RewriteCond %{HTTPS} !=on
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
${redirectsBlock}
# Custom 404 page
ErrorDocument 404 /404.html

# Security headers
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "DENY"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "geolocation=(), microphone=(), camera=()"
</IfModule>

# Cache static immutable Astro assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 5 minutes"
  ExpiresByType application/xml "access plus 1 hour"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
`;
}

export function loadRedirectsManifest(filePath = path.resolve('src/data/redirects.json')): RedirectsManifest {
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8')) as RedirectsManifest;
  validateRedirectsManifest(raw);
  return raw;
}
