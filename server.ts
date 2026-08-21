import express from 'express';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to run Python bridge
function callPythonBridge(action: string, payload: any = {}): Promise<any> {
  return new Promise((resolve, reject) => {
    const pythonProcess = spawn('python3', [
      path.join(__dirname, 'algoscape', 'bridge.py'),
      action,
      JSON.stringify(payload)
    ]);

    let output = '';
    let errorOutput = '';

    pythonProcess.stdout.on('data', (data) => {
      output += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        return reject(new Error(`Python bridge failed with code ${code}: ${errorOutput}`));
      }
      try {
        const parsed = JSON.parse(output.trim());
        resolve(parsed);
      } catch (err) {
        reject(new Error(`Failed to parse Python output: ${output} (Error: ${err})`));
      }
    });
  });
}

// API Routes powered by Python engine
app.get('/api/catalog', async (req, res) => {
  try {
    const data = await callPythonBridge('catalog');
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/strategies', async (req, res) => {
  try {
    const data = await callPythonBridge('strategies');
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/intent', async (req, res) => {
  try {
    const data = await callPythonBridge('intent', req.body);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/rank', async (req, res) => {
  try {
    const data = await callPythonBridge('rank', req.body);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/compare', async (req, res) => {
  try {
    const data = await callPythonBridge('compare', req.body);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/growth', async (req, res) => {
  try {
    const data = await callPythonBridge('growth', req.body);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/fairness', async (req, res) => {
  try {
    const data = await callPythonBridge('fairness', req.body);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/graph', async (req, res) => {
  try {
    const data = await callPythonBridge('graph', req.body);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Setup frontend integration (Vite dev server in development, static in production)
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AlgoScape server running on http://localhost:${PORT} with Python 3.10 Engine`);
  });
}

startServer();
