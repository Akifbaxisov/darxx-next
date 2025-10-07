import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import process from 'process';

const baseUrl = 'https://api.darx.az';

function getSchemaPath(domain) {
  return `${domain}/api/swagger/client_v1/swagger.json`;
}

const srcPath = path.join(process.cwd(), 'src');

const config = {
  schemaFile: getSchemaPath(baseUrl),
  outputFile: path.join(srcPath, 'service/api/allApis.ts'),
  exportName: 'allApis',
  apiFile: path.join(srcPath, 'service/api/baseApi.ts'),
  apiImport: 'baseApi',
  hooks: true,
};

const __dirname = path.dirname(
  new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')
);

const configPath = path.join(__dirname, 'temp-config.js');
console.log('Generating config file at:', configPath);

fs.writeFileSync(configPath, `module.exports = ${JSON.stringify(config, null, 2)}`, 'utf8');

try {
  execSync(`npx @rtk-query/codegen-openapi ${configPath}`, {
    stdio: 'inherit',
  });
  console.log('API generation completed successfully!');
} catch (error) {
  console.error('Error executing command:', error.message);
  process.exit(1);
} finally {
  if (fs.existsSync(configPath)) {
    fs.unlinkSync(configPath);
  }
}
