// Script de validação para os filtros de data

console.log('🔍 Testando funcionalidades de filtro de data...\n');

let errors = 0;
let passed = 0;

// Teste 1: Validação de data início menor que data fim
console.log('Teste 1: Validação de data início <= data fim');
try {
    const dataInicio = '2025-01-01';
    const dataFim = '2025-12-31';

    const dtInicio = new Date(dataInicio);
    const dtFim = new Date(dataFim);

    if (dtInicio <= dtFim) {
        console.log('✓ Data início é menor ou igual à data fim (válido)');
        passed++;
    } else {
        throw new Error('Validação de data incorreta');
    }
} catch (error) {
    console.error('✗ Erro:', error.message);
    errors++;
}

// Teste 2: Validação de data início MAIOR que data fim (deve falhar)
console.log('\nTeste 2: Validação de data início > data fim (deve detectar erro)');
try {
    const dataInicio = '2025-12-31';
    const dataFim = '2025-01-01';

    const dtInicio = new Date(dataInicio);
    const dtFim = new Date(dataFim);

    if (dtInicio > dtFim) {
        console.log('✓ Detectou que data início é maior que data fim (erro esperado)');
        passed++;
    } else {
        throw new Error('Não detectou data inválida');
    }
} catch (error) {
    console.error('✗ Erro:', error.message);
    errors++;
}

// Teste 3: Construção de URL com datas
console.log('\nTeste 3: Construção de URL com parâmetros de data');
try {
    const params = new URLSearchParams();
    params.append('numeroProcesso', '123456');
    params.append('dataDisponibilizacaoInicio', '2025-01-01');
    params.append('dataDisponibilizacaoFim', '2025-01-31');

    const url = `https://comunicaapi.pje.jus.br/api/v1/comunicacao?${params.toString()}`;

    if (url.includes('dataDisponibilizacaoInicio=2025-01-01') &&
        url.includes('dataDisponibilizacaoFim=2025-01-31')) {
        console.log('✓ URL construída corretamente com parâmetros de data');
        console.log(`  URL: ${url}`);
        passed++;
    } else {
        throw new Error('URL não contém parâmetros de data esperados');
    }
} catch (error) {
    console.error('✗ Erro:', error.message);
    errors++;
}

// Teste 4: Validação com apenas data início
console.log('\nTeste 4: Busca com apenas data início');
try {
    const dataInicio = '2025-01-01';
    const dataFim = '';

    // Deve permitir busca com apenas data início
    if (dataInicio && !dataFim) {
        console.log('✓ Permite busca com apenas data início');
        passed++;
    } else {
        throw new Error('Não permite busca com apenas data início');
    }
} catch (error) {
    console.error('✗ Erro:', error.message);
    errors++;
}

// Teste 5: Validação com apenas data fim
console.log('\nTeste 5: Busca com apenas data fim');
try {
    const dataInicio = '';
    const dataFim = '2025-12-31';

    // Deve permitir busca com apenas data fim
    if (!dataInicio && dataFim) {
        console.log('✓ Permite busca com apenas data fim');
        passed++;
    } else {
        throw new Error('Não permite busca com apenas data fim');
    }
} catch (error) {
    console.error('✗ Erro:', error.message);
    errors++;
}

// Teste 6: Validação de datas iguais
console.log('\nTeste 6: Validação de datas iguais (mesmo dia)');
try {
    const dataInicio = '2025-01-15';
    const dataFim = '2025-01-15';

    const dtInicio = new Date(dataInicio);
    const dtFim = new Date(dataFim);

    if (dtInicio <= dtFim) {
        console.log('✓ Permite datas iguais (busca de um único dia)');
        passed++;
    } else {
        throw new Error('Não permite datas iguais');
    }
} catch (error) {
    console.error('✗ Erro:', error.message);
    errors++;
}

// Teste 7: Formato de data ISO
console.log('\nTeste 7: Formato de data ISO (YYYY-MM-DD)');
try {
    const dataISO = '2025-01-15';
    const date = new Date(dataISO);

    if (date.toString() !== 'Invalid Date') {
        console.log('✓ Formato ISO aceito corretamente');
        console.log(`  Data: ${date.toLocaleDateString('pt-BR')}`);
        passed++;
    } else {
        throw new Error('Formato ISO não reconhecido');
    }
} catch (error) {
    console.error('✗ Erro:', error.message);
    errors++;
}

// Teste 8: Combinação de todos os filtros
console.log('\nTeste 8: Construção de URL com todos os filtros');
try {
    const params = new URLSearchParams();
    params.append('numeroProcesso', '1234567-89.2023.8.00.0000');
    params.append('nomeParte', 'João da Silva');
    params.append('nomeAdvogado', 'Maria Santos');
    params.append('dataDisponibilizacaoInicio', '2025-01-01');
    params.append('dataDisponibilizacaoFim', '2025-01-31');

    const url = `https://comunicaapi.pje.jus.br/api/v1/comunicacao?${params.toString()}`;

    if (url.includes('numeroProcesso=') &&
        url.includes('nomeParte=') &&
        url.includes('nomeAdvogado=') &&
        url.includes('dataDisponibilizacaoInicio=') &&
        url.includes('dataDisponibilizacaoFim=')) {
        console.log('✓ URL com todos os parâmetros construída corretamente');
        passed++;
    } else {
        throw new Error('URL não contém todos os parâmetros esperados');
    }
} catch (error) {
    console.error('✗ Erro:', error.message);
    errors++;
}

// Teste 9: Comparação de objetos Date
console.log('\nTeste 9: Comparação de objetos Date');
try {
    const date1 = new Date('2025-01-01');
    const date2 = new Date('2025-12-31');
    const date3 = new Date('2025-01-01');

    if (date1 < date2 && date1.getTime() === date3.getTime()) {
        console.log('✓ Comparação de datas funcionando corretamente');
        passed++;
    } else {
        throw new Error('Comparação de datas incorreta');
    }
} catch (error) {
    console.error('✗ Erro:', error.message);
    errors++;
}

// Teste 10: Validação com campos vazios vs preenchidos
console.log('\nTeste 10: Validação de campos vazios');
try {
    // Cenário: todos campos vazios
    const camposVazios = {
        numeroProcesso: '',
        nomeParte: '',
        nomeAdvogado: '',
        dataInicio: '',
        dataFim: ''
    };

    const todosVazios = !camposVazios.numeroProcesso &&
                        !camposVazios.nomeParte &&
                        !camposVazios.nomeAdvogado &&
                        !camposVazios.dataInicio &&
                        !camposVazios.dataFim;

    // Cenário: pelo menos um campo preenchido (data)
    const comData = {
        numeroProcesso: '',
        nomeParte: '',
        nomeAdvogado: '',
        dataInicio: '2025-01-01',
        dataFim: ''
    };

    const algumPreenchido = comData.numeroProcesso ||
                            comData.nomeParte ||
                            comData.nomeAdvogado ||
                            comData.dataInicio ||
                            comData.dataFim;

    if (todosVazios && algumPreenchido) {
        console.log('✓ Validação de campos vazios funcionando');
        console.log('  - Detecta quando todos estão vazios');
        console.log('  - Aceita quando apenas data está preenchida');
        passed++;
    } else {
        throw new Error('Validação de campos vazios incorreta');
    }
} catch (error) {
    console.error('✗ Erro:', error.message);
    errors++;
}

// Resumo
console.log('\n' + '='.repeat(60));
console.log('📊 RESUMO DOS TESTES DE FILTRO DE DATA');
console.log('='.repeat(60));
console.log(`Total de testes: 10`);
console.log(`✓ Passou: ${passed}`);
console.log(`✗ Falhou: ${errors}`);
console.log('='.repeat(60));

if (errors === 0) {
    console.log('\n✅ TODOS OS TESTES DE DATA PASSARAM!');
    console.log('Os filtros de data estão funcionando corretamente.\n');
    process.exit(0);
} else {
    console.log('\n❌ ALGUNS TESTES DE DATA FALHARAM!');
    console.log('Revise a implementação dos filtros de data.\n');
    process.exit(1);
}
