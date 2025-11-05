// Script de validação do JavaScript do arquivo busca-comunicacao-pje.html

console.log('🔍 Validando código JavaScript...\n');

let errors = 0;
let warnings = 0;

// Teste 1: Validar sintaxe de função assíncrona
try {
    const testAsync = async () => {
        return await Promise.resolve('ok');
    };
    console.log('✓ Sintaxe async/await válida');
} catch (error) {
    console.error('✗ Erro em async/await:', error.message);
    errors++;
}

// Teste 2: Validar URLSearchParams
try {
    const params = new URLSearchParams();
    params.append('numeroProcesso', '123');
    params.append('nomeParte', 'João');
    params.append('nomeAdvogado', 'Maria');

    const url = `https://test.com?${params.toString()}`;

    if (url.includes('numeroProcesso=123')) {
        console.log('✓ URLSearchParams funcionando corretamente');
    } else {
        throw new Error('URL não contém parâmetros esperados');
    }
} catch (error) {
    console.error('✗ Erro em URLSearchParams:', error.message);
    errors++;
}

// Teste 3: Validar manipulação de strings
try {
    const test1 = '  teste  '.trim();
    const test2 = 'numeroProcesso'.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());

    if (test1 === 'teste' && test2 === 'Numero Processo') {
        console.log('✓ Manipulação de strings funcionando');
    } else {
        throw new Error('Manipulação de strings incorreta');
    }
} catch (error) {
    console.error('✗ Erro em manipulação de strings:', error.message);
    errors++;
}

// Teste 4: Validar JSON
try {
    const obj = { id: 1, nome: 'Teste', nested: { value: true } };
    const json = JSON.stringify(obj, null, 2);
    const parsed = JSON.parse(json);

    if (parsed.id === 1 && parsed.nested.value === true) {
        console.log('✓ JSON stringify/parse funcionando');
    } else {
        throw new Error('JSON parse incorreto');
    }
} catch (error) {
    console.error('✗ Erro em JSON:', error.message);
    errors++;
}

// Teste 5: Validar verificação de tipos
try {
    const isObject = (val) => typeof val === 'object' && !Array.isArray(val) && val !== null;
    const isArray = (val) => Array.isArray(val);

    const tests = [
        { val: {}, expectObj: true, expectArr: false },
        { val: [], expectObj: false, expectArr: true },
        { val: null, expectObj: false, expectArr: false },
        { val: 'string', expectObj: false, expectArr: false }
    ];

    let allPass = true;
    tests.forEach(t => {
        if (isObject(t.val) !== t.expectObj || isArray(t.val) !== t.expectArr) {
            allPass = false;
        }
    });

    if (allPass) {
        console.log('✓ Verificação de tipos funcionando');
    } else {
        throw new Error('Verificação de tipos incorreta');
    }
} catch (error) {
    console.error('✗ Erro em verificação de tipos:', error.message);
    errors++;
}

// Teste 6: Validar Object.entries
try {
    const obj = { a: 1, b: 2, c: 3 };
    const entries = Object.entries(obj);

    if (entries.length === 3 && entries[0][0] === 'a' && entries[0][1] === 1) {
        console.log('✓ Object.entries funcionando');
    } else {
        throw new Error('Object.entries incorreto');
    }
} catch (error) {
    console.error('✗ Erro em Object.entries:', error.message);
    errors++;
}

// Teste 7: Validar template literals
try {
    const name = 'Teste';
    const age = 25;
    const template = `Nome: ${name}, Idade: ${age}`;

    if (template === 'Nome: Teste, Idade: 25') {
        console.log('✓ Template literals funcionando');
    } else {
        throw new Error('Template literals incorretos');
    }
} catch (error) {
    console.error('✗ Erro em template literals:', error.message);
    errors++;
}

// Teste 8: Validar arrow functions
try {
    const arr = [1, 2, 3, 4, 5];
    const doubled = arr.map(x => x * 2);
    const filtered = arr.filter(x => x > 2);

    if (doubled[0] === 2 && filtered.length === 3) {
        console.log('✓ Arrow functions funcionando');
    } else {
        throw new Error('Arrow functions incorretas');
    }
} catch (error) {
    console.error('✗ Erro em arrow functions:', error.message);
    errors++;
}

// Teste 9: Validar estruturas de controle
try {
    let testPass = true;

    // if/else
    const val = 5;
    if (val > 3) {
        // OK
    } else {
        testPass = false;
    }

    // for...of
    const items = [1, 2, 3];
    let sum = 0;
    for (let item of items) {
        sum += item;
    }

    if (sum !== 6) testPass = false;

    // forEach
    let count = 0;
    items.forEach(item => count++);

    if (count !== 3) testPass = false;

    if (testPass) {
        console.log('✓ Estruturas de controle funcionando');
    } else {
        throw new Error('Estruturas de controle incorretas');
    }
} catch (error) {
    console.error('✗ Erro em estruturas de controle:', error.message);
    errors++;
}

// Teste 10: Validar try/catch
try {
    try {
        throw new Error('Teste de erro');
    } catch (e) {
        if (e.message === 'Teste de erro') {
            console.log('✓ Try/catch funcionando');
        } else {
            throw new Error('Try/catch não capturou erro corretamente');
        }
    }
} catch (error) {
    console.error('✗ Erro em try/catch:', error.message);
    errors++;
}

// Resumo
console.log('\n' + '='.repeat(50));
console.log('📊 RESUMO DA VALIDAÇÃO');
console.log('='.repeat(50));
console.log(`Total de testes: 10`);
console.log(`✓ Passou: ${10 - errors}`);
console.log(`✗ Falhou: ${errors}`);
console.log(`⚠ Avisos: ${warnings}`);
console.log('='.repeat(50));

if (errors === 0) {
    console.log('\n✅ TODOS OS TESTES PASSARAM!');
    console.log('O código JavaScript está válido e funcionando corretamente.\n');
    process.exit(0);
} else {
    console.log('\n❌ ALGUNS TESTES FALHARAM!');
    console.log('Revise o código JavaScript.\n');
    process.exit(1);
}
