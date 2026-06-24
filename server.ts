import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy Gemini API initialization helper to prevent startup crashes if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY non configurée. Veuillez l'ajouter dans l'onglet Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// API endpoint for Elegance Africa's Smart Stylist Advisor
app.post('/api/gemini/advisor', async (req: express.Request, res: express.Response) => {
  try {
    const { fabric, occasion, preferences, colors } = req.body;
    
    const client = getGeminiClient();
    
    const prompt = `Tu es le Directeur de Création et Styliste de luxe de la marque "Elegance Africa", une maison de haute couture africaine moderne de prestige.
Un client cherche des conseils personnalisés haut de gamme pour l'occasion suivante :
- Tissu traditionnel de base : ${fabric || "Bogolan"}
- Occasion de prestige : ${occasion || "Gala d'Excellence"}
- Préférences de coupe : ${preferences || "Épuré, géométrique et contemporain"}
- Dominance couleur souhaitée : ${colors || "Tons chauds de terre avec des accents de bronze"}

Rédige un guide de style haut de gamme, respectueux de l'héritage africain et profondément élégant.
Tu dois renvoyer la réponse STRICTEMENT sous la forme d'un objet JSON brut valide avec exactement la structure suivante :
{
  "lookTitle": "Un titre de création poétique en français",
  "symbolism": "Une explication culturelle profonde de la symbolique du tissu traditionnel (${fabric}), de ses motifs historiques, et de comment cette force symbolique magnifie l'occasion (${occasion}).",
  "description": "Une description extrêmement riche, précise et luxueuse du design proposé. Comment fusionner le tissu traditionnel avec des matières luxueuses modernes comme la soie sauvage, le cachemire ou le lin structuré.",
  "stylingTips": "Des recommandations de stylisme précises pour parfaire le look : accessoires artisanaux, bijoux de créateur (ex: bronze, perles précieuses), chaussures élégantes, coiffure et maintien physique.",
  "colorPalette": ["Hex1", "Hex2", "Hex3", "Hex4"]
}

La réponse doit être un JSON pur valide, sans balise de code markdown.`;

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const responseText = response.text || "{}";
    const cleanedText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    
    let result;
    try {
      result = JSON.parse(cleanedText);
    } catch (e) {
      result = {
        lookTitle: "L'Étoile du Bogolan",
        symbolism: `Le ${fabric} raconte une histoire ancestrale de connexion à la terre et de protection sociale, s'accordant avec grâce pour ce grand moment.`,
        description: `Une coupe tailleur minimaliste en lin beige, rehaussée de revers géométriques en ${fabric} authentique filé à la main, structurant la carrure avec superbe.`,
        stylingTips: `Accompagnez ce tailleur d'un sautoir en bronze sculpté et de mocassins en cuir brun brossé.`,
        colorPalette: ["#1C1917", "#B45309", "#D97706", "#F5F5F4"]
      };
    }
    
    res.json(result);
  } catch (error: any) {
    console.error("Gemini Advisor Error:", error);
    res.status(500).json({ error: error.message || "Une erreur est survenue." });
  }
});

// Serve assets and build output
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
