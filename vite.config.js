import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Copia automaticamente as imagens geradas para a pasta public/images ao iniciar/recarregar o Vite
try {
  const artifactsDir = 'C:\\Users\\humberto.freitas\\.gemini\\antigravity-ide\\brain\\92f5d194-330f-4da9-9c26-53c86130515f';
  const publicDir = path.join(process.cwd(), 'public', 'images');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  const files = fs.readdirSync(artifactsDir);
  const mappings = [
    { prefix: 'pula_pula_castelo_', dest: '1.png' },
    { prefix: 'cama_elastica_', dest: '2.png' },
    { prefix: 'piscina_bolinhas_', dest: '3.png' },
    { prefix: 'toboga_inflavel_', dest: '4.png' },
    { prefix: 'algodao_doce_', dest: '5.png' },
    { prefix: 'touro_mecanico_', dest: '6.png' }
  ];
  mappings.forEach(mapping => {
    const file = files.find(f => f.startsWith(mapping.prefix) && f.endsWith('.png'));
    if (file) {
      fs.copyFileSync(path.join(artifactsDir, file), path.join(publicDir, mapping.dest));
    }
  });
} catch (e) {
  console.error("Erro ao copiar imagens", e);
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})
