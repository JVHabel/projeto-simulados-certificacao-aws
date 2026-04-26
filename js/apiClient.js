/**
 * js/apiClient.js
 * Cliente para comunicação com a API de resultados (backend NestJS).
 * Envia resultados de simulados de forma assíncrona sem bloquear a UI.
 */

const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Gera ou recupera um ID anônimo persistente para o usuário.
 */
function getAnonymousUserId() {
  const key = 'aws_sim_anon_id';
  let id = localStorage.getItem(key);
  if (!id) {
    id = 'anon_' + crypto.randomUUID().slice(0, 12);
    localStorage.setItem(key, id);
  }
  return id;
}

/**
 * Envia os resultados de um simulado para a API.
 * Falha silenciosamente para não quebrar a experiência offline.
 * @param {Object} results - Resultado do engine.getFinalResults()
 * @param {Object} meta - Metadados extras { mode, difficulty, timeSpentSeconds }
 */
export async function submitResultsToAPI(results, meta = {}) {
  try {
    const payload = {
      userId: getAnonymousUserId(),
      certification: results.certId,
      mode: meta.mode || 'exam',
      difficulty: meta.difficulty || 'all',
      totalQuestions: results.total,
      correctAnswers: results.score,
      scorePercent: Math.round(results.percentage * 100) / 100,
      timeSpentSeconds: meta.timeSpentSeconds || 0,
      questions: results.answers.map(a => ({
        questionId: a.id || 0,
        domain: a.domain || '',
        selectedAnswer: Array.isArray(a.userSelection) ? a.userSelection[0] : a.userSelection,
        correctAnswer: Array.isArray(a.correct) ? a.correct[0] : a.correct,
        isCorrect: a.isCorrect,
      })),
    };

    const response = await fetch(`${API_BASE_URL}/submit-results`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      console.log('✅ Resultado enviado para a API com sucesso.');
    } else {
      console.warn('⚠️ API retornou erro:', response.status);
    }
  } catch (error) {
    // Falha silenciosa — o app funciona offline normalmente
    console.warn('⚠️ API indisponível. Resultado salvo apenas localmente.', error.message);
  }
}
