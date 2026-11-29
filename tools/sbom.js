const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const deps = Object.assign({}, pkg.dependencies, pkg.devDependencies, pkg.optionalDependencies);
const components = Object.keys(deps).sort().map((name) => ({
  type: 'library',
  name,
  version: String(deps[name]),
  purl: `pkg:npm/${encodeURIComponent(name)}@${encodeURIComponent(String(deps[name]))}`
}));

const seed = `${pkg.name}@${pkg.version}`;
const hash = crypto.createHash('sha256').update(seed).digest('hex');
const serial = `urn:uuid:${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20, 32)}`;

const bom = {
  bomFormat: 'CycloneDX',
  specVersion: '1.5',
  serialNumber: serial,
  version: 1,
  metadata: {
    timestamp: new Date().toISOString(),
    tools: [{ vendor: 'star-trail', name: 'sbom.js', version: '1' }],
    component: {
      type: 'application',
      name: pkg.name,
      version: pkg.version,
      purl: `pkg:npm/${encodeURIComponent(pkg.name)}@${encodeURIComponent(pkg.version)}`
    }
  },
  components
};

fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true });
const out = path.join(root, 'artifacts', 'sbom.cdx.json');
fs.writeFileSync(out, JSON.stringify(bom, null, 2));
console.log(`sbom written: ${out} (${components.length} components)`);
