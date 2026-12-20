const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const BANK_FILES = [
  'assets/js/bank/joule-studio.js',
  'assets/js/bank/agents-workflows.js',
  'assets/js/bank/mcp-integration.js',
  'assets/js/bank/ai-agent-hub.js',
  'assets/js/bank/deployment-governance.js',
  'assets/js/bank/best-practices.js',
  'assets/js/bank/extra-joule-studio.js',
  'assets/js/bank/extra-agents.js',
  'assets/js/bank/extra-workflows.js',
  'assets/js/bank/extra-mcp-context.js',
  'assets/js/bank/extra-agent-hub.js',
  'assets/js/bank/extra-deployment.js',
  'assets/js/bank/extra-best-practices.js'
];

function run(context, file) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, file), 'utf8'), context, { filename: file });
}

function loadContext() {
  const store = new Map();
  const context = vm.createContext({
    console,
    document: { addEventListener() {}, documentElement: { setAttribute() {} } },
    localStorage: {
      getItem: k => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k)
    }
  });
  run(context, 'assets/js/i18n.js');
  run(context, 'assets/js/contexts.js');
  BANK_FILES.forEach(f => run(context, f));
  return context;
}

test('a configuração do exame fornece duração, quantidade e pontuação mínima ao motor', () => {
  const { I18N } = loadContext();
  assert.equal(I18N.examConfig.examDurationMinutes, 90);
  assert.equal(I18N.examConfig.totalQuestions, 50);
  assert.equal(I18N.examConfig.passScore, 65);
});

test('o exame inclui as 50 questões e os sete cenários sem alterar o cenário de origem', () => {
  const { CJSDSIM } = loadContext();
  const pool = CJSDSIM.buildQuestionPool(CJSDSIM.examPlan);
  assert.equal(pool.length, 50);
  assert.equal(new Set(pool.map(q => q.id)).size, 50);
  assert.deepEqual([...new Set(pool.map(q => q.scenario))].sort(), [
    'agents', 'aiAgentHub', 'bestPractices', 'deployment', 'jouleStudio', 'mcp', 'workflows'
  ]);
  assert.equal(pool.filter(q => q.scenario === 'workflows').length, 7);
});

test('cada questão recebe uma ordem de opções que é uma permutação completa', () => {
  const { CJSDSIM } = loadContext();
  CJSDSIM.buildQuestionPool(CJSDSIM.examPlan).forEach(q => {
    assert.equal(CJSDSIM.optionCount(q), 4, q.id);
    assert.deepEqual([...q.order].sort(), [0, 1, 2, 3], q.id);
  });
});

test('a resposta correta não fica sempre na primeira posição exibida', () => {
  const { CJSDSIM } = loadContext();
  const firstPositions = new Set();
  for (let i = 0; i < 5; i++) {
    CJSDSIM.buildQuestionPool(CJSDSIM.examPlan).forEach(q => firstPositions.add(q.order.indexOf(0)));
  }
  assert.ok(firstPositions.size > 1, 'correct option should appear in different positions');
});

test('a correção compara o conjunto escolhido com o conjunto correto', () => {
  const { CJSDSIM } = loadContext();
  const single = { t: { en: ['q', 'a', 'b', 'c', 'd', 'e'] } };
  assert.equal(CJSDSIM.isAnswerCorrect(single, [0]), true);
  assert.equal(CJSDSIM.isAnswerCorrect(single, [1]), false);
  assert.equal(CJSDSIM.isAnswerCorrect(single, []), false);
  assert.equal(CJSDSIM.isAnswerCorrect(single, [0, 1]), false);

  const multi = { multi: true, correct: [0, 2], t: { en: ['q', 'a', 'b', 'c', 'd', 'e'] } };
  assert.equal(CJSDSIM.isAnswerCorrect(multi, [2, 0]), true);
  assert.equal(CJSDSIM.isAnswerCorrect(multi, [0]), false);
  assert.equal(CJSDSIM.isAnswerCorrect(multi, [0, 1, 2]), false);
});

test('a correção não altera o array de respostas do usuário', () => {
  const { CJSDSIM } = loadContext();
  const answer = [3, 1];
  CJSDSIM.isAnswerCorrect({ correct: [1, 3], t: { en: ['q', 'a', 'b', 'c', 'd', 'e'] } }, answer);
  assert.deepEqual(answer, [3, 1]);
});

test('feedback imediato: resposta correta não lista erros', () => {
  const { CJSDSIM } = loadContext();
  const q = { t: { en: ['q', 'a', 'b', 'c', 'd', 'e'] } };
  const fb = CJSDSIM.answerFeedback(q, [0]);
  assert.equal(fb.ok, true);
  assert.deepEqual([...fb.correct], [0]);
  assert.deepEqual([...fb.wrongChosen], []);
  assert.deepEqual([...fb.missed], []);
});

test('feedback imediato: resposta errada aponta a escolha errada e a correta', () => {
  const { CJSDSIM } = loadContext();
  const fb = CJSDSIM.answerFeedback({ t: { en: ['q', 'a', 'b', 'c', 'd', 'e'] } }, [2]);
  assert.equal(fb.ok, false);
  assert.deepEqual([...fb.wrongChosen], [2]);
  assert.deepEqual([...fb.missed], [0]);
});

test('feedback imediato: múltipla escolha parcial identifica a alternativa esquecida', () => {
  const { CJSDSIM } = loadContext();
  const q = { multi: true, correct: [0, 2], t: { en: ['q', 'a', 'b', 'c', 'd', 'e'] } };
  const fb = CJSDSIM.answerFeedback(q, [0, 1]);
  assert.equal(fb.ok, false);
  assert.deepEqual([...fb.wrongChosen], [1]);
  assert.deepEqual([...fb.missed], [2]);
});

test('justificativa por alternativa é opcional e respeita o idioma', () => {
  const { CJSDSIM } = loadContext();
  const q = { why: { en: ['ok', 'no-b', 'no-c', 'no-d'], pt: ['certo', 'não-b', 'não-c', 'não-d'] } };
  assert.equal(CJSDSIM.optionRationale(q, 1, 'pt'), 'não-b');
  assert.equal(CJSDSIM.optionRationale(q, 1, 'en'), 'no-b');
  assert.equal(CJSDSIM.optionRationale({}, 1, 'pt'), '');
});

test('restaurar um exame salvo preserva a ordem das questões e das opções', () => {
  const { CJSDSIM } = loadContext();
  const pool = CJSDSIM.buildQuestionPool(CJSDSIM.examPlan);
  const saved = JSON.parse(JSON.stringify(pool.map(q => ({ id: q.id, order: q.order }))));
  const restored = CJSDSIM.restoreQuestions(saved);
  assert.deepEqual([...restored.map(q => q.id)], [...pool.map(q => q.id)]);
  assert.deepEqual(JSON.stringify(restored.map(q => q.order)), JSON.stringify(pool.map(q => q.order)));
});

test('restaurar aceita o formato antigo (apenas ids) e ignora ids desconhecidos', () => {
  const { CJSDSIM } = loadContext();
  const restored = CJSDSIM.restoreQuestions(['js01', 'nao-existe']);
  assert.equal(restored.length, 1);
  assert.deepEqual([...restored[0].order], [0, 1, 2, 3]);
});

test('todos os cenários têm descrição nos dois idiomas', () => {
  const { CJSDSIM, I18N } = loadContext();
  ['pt', 'en'].forEach(lang => {
    I18N.currentLang = lang;
    Object.keys(CJSDSIM.scenarioMeta).forEach(id => {
      assert.ok(CJSDSIM.getScenarioDesc(id).length > 20, `${lang}:${id}`);
    });
  });
});

test('todas as chaves de rótulo de cenário e domínio existem em PT e EN', () => {
  const { CJSDSIM, I18N } = loadContext();
  const keys = [
    ...Object.values(CJSDSIM.scenarioMeta).map(m => m.labelKey),
    ...Object.values(CJSDSIM.domainMeta).map(m => m.labelKey)
  ];
  keys.forEach(k => {
    assert.ok(I18N.strings.pt[k], `pt:${k}`);
    assert.ok(I18N.strings.en[k], `en:${k}`);
  });
});

test('PT e EN têm exatamente as mesmas chaves de interface', () => {
  const { I18N } = loadContext();
  assert.deepEqual(Object.keys(I18N.strings.pt).sort(), Object.keys(I18N.strings.en).sort());
});

function loadFlashcards() {
  const context = loadContext();
  run(context, 'assets/js/flashcards.js');
  return context.CJSDSIM.flashcards;
}

test('SM-2: acertos sucessivos aumentam o intervalo e marcam como dominado no 3º', () => {
  const { reviewCard, EMPTY_PROGRESS } = loadFlashcards();
  const day = 24 * 60 * 60 * 1000;
  const p1 = reviewCard(EMPTY_PROGRESS, 4, 1000);
  assert.equal(p1.interval, 1);
  assert.equal(p1.status, 'learning');
  assert.equal(p1.due, 1000 + day);
  const p2 = reviewCard(p1, 4, 2000);
  assert.equal(p2.interval, 6);
  const p3 = reviewCard(p2, 4, 3000);
  assert.ok(p3.interval > 6);
  assert.equal(p3.status, 'mastered');
});

test('SM-2: errar zera as repetições, reduz a facilidade e deixa o cartão para revisão imediata', () => {
  const { reviewCard, EMPTY_PROGRESS } = loadFlashcards();
  const learned = reviewCard(reviewCard(EMPTY_PROGRESS, 4, 1), 4, 2);
  const failed = reviewCard(learned, 1, 5000);
  assert.equal(failed.reviews, 0);
  assert.equal(failed.status, 'learning');
  assert.equal(failed.due, 5000);
  assert.ok(failed.easeFactor < learned.easeFactor);
  assert.ok(failed.easeFactor >= 1.3);
});

test('SM-2: a revisão não altera o registro anterior', () => {
  const { reviewCard } = loadFlashcards();
  const prev = { status: 'learning', reviews: 1, lastReview: 1, easeFactor: 2.5, interval: 1, due: 2 };
  const snapshot = JSON.stringify(prev);
  reviewCard(prev, 4, 10);
  assert.equal(JSON.stringify(prev), snapshot);
});

function allBankQuestions() {
  const { CC_BANKS } = loadContext();
  return Object.keys(CC_BANKS).flatMap(id => CC_BANKS[id].concepts);
}

test('o banco completo tem 450 questões com ids únicos', () => {
  const questions = allBankQuestions();
  assert.equal(questions.length, 450);
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
});

test('cada questão tem pergunta, 4 opções e explicação em PT e EN', () => {
  allBankQuestions().forEach(q => {
    ['en', 'pt'].forEach(lang => {
      const t = q.t[lang];
      assert.ok(Array.isArray(t) && t.length === 6, q.id + ' ' + lang + ' precisa de 6 entradas');
      t.forEach((s, i) => assert.ok(typeof s === 'string' && s.trim().length > 0, q.id + ' ' + lang + '[' + i + '] vazio'));
    });
  });
});

test('cenário e domínio de cada questão existem em scenarioMeta', () => {
  const { CJSDSIM } = loadContext();
  allBankQuestions().forEach(q => {
    assert.ok(CJSDSIM.scenarioMeta[q.scenario], q.id + ': cenário ' + q.scenario);
    assert.ok(CJSDSIM.scenarioMeta[q.domain], q.id + ': domínio ' + q.domain);
  });
});

test('índices corretos são válidos e questões múltiplas exigem 2+ respostas', () => {
  allBankQuestions().forEach(q => {
    if (q.multi) {
      assert.ok(Array.isArray(q.correct) && q.correct.length >= 2, q.id + ': multi sem 2 corretas');
      assert.match(q.t.en[0], /\(Choose two\.\)/, q.id);
      assert.match(q.t.pt[0], /\(Escolha duas\.\)/, q.id);
    }
    if (Array.isArray(q.correct)) {
      q.correct.forEach(i => assert.ok(Number.isInteger(i) && i >= 0 && i < 4, q.id + ': índice ' + i));
      assert.equal(new Set(q.correct).size, q.correct.length, q.id + ': índices repetidos');
    }
  });
});

function correctIndexes(q) {
  return Array.isArray(q.correct) ? q.correct : [0];
}

test('a resposta correta não se denuncia por ser a alternativa mais longa', () => {
  const questions = allBankQuestions();
  ['en', 'pt'].forEach(lang => {
    let longestIsCorrect = 0;
    questions.forEach(q => {
      const lens = q.t[lang].slice(1, 5).map(s => s.length);
      const max = Math.max(...lens);
      const winners = lens.map((l, i) => (l === max ? i : -1)).filter(i => i >= 0);
      if (winners.length === 1 && correctIndexes(q).includes(winners[0])) longestIsCorrect++;
    });
    const ratio = longestIsCorrect / questions.length;
    assert.ok(ratio <= 0.4, lang + ': correta é a mais longa em ' + Math.round(ratio * 100) + '% das questões');
  });
});

test('distratores não usam absolutos que entregam a resposta', () => {
  const tells = {
    en: /\b(only|never|always|without any|no need|immediately|completely|entirely|manually)\b/i,
    pt: /(?:^|[^\p{L}])(apenas|somente|nunca|sempre|sem nenhum|sem nenhuma|sem qualquer|imediatamente|completamente|totalmente|manualmente)(?![\p{L}])/iu
  };
  const questions = allBankQuestions();
  ['en', 'pt'].forEach(lang => {
    let distractors = 0;
    let flagged = 0;
    questions.forEach(q => {
      const right = correctIndexes(q);
      q.t[lang].slice(1, 5).forEach((s, i) => {
        if (right.includes(i)) return;
        distractors++;
        if (tells[lang].test(s)) flagged++;
      });
    });
    const ratio = flagged / distractors;
    assert.ok(ratio <= 0.15, lang + ': ' + Math.round(ratio * 100) + '% dos distratores usam absolutos');
  });
});

test('as opções de cada questão não se repetem', () => {
  allBankQuestions().forEach(q => {
    ['en', 'pt'].forEach(lang => {
      const opts = q.t[lang].slice(1, 5).map(s => s.trim().toLowerCase());
      assert.equal(new Set(opts).size, 4, q.id + ' ' + lang + ': opções duplicadas');
    });
  });
});

test('toda alternativa errada explica por que está errada em PT e EN', () => {
  const { CJSDSIM } = loadContext();
  CJSDSIM.allQuestions().forEach(q => {
    const correct = CJSDSIM.correctOptions(q);
    ['pt', 'en'].forEach(lang => {
      for (let i = 0; i < CJSDSIM.optionCount(q); i++) {
        const text = q.why[lang][i];
        if (correct.includes(i)) assert.equal(text, '', `${q.id}/${lang}/${i} é correta e não deve ter justificativa de erro`);
        else assert.ok(text.length > 10, `${q.id}/${lang}/${i} sem justificativa`);
      }
    });
  });
});
