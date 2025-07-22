let data = {
    trilhas: [
        {
            nome: 'Cacto',
            descricao: 'lorem ipsum dolor ',
            progresso: 60,
        },
        {
            nome: 'Tomate',
            descricao: 'lorem ipsum dolor ',
            progresso: 30,
        },
        {
            nome: 'Lavanda',
            descricao: 'lorem ipsum dolor ',
            progresso: 90,
        },

    ],
    lembretes: [
        {
            icon: 'water-sharp',
            titulo: 'Lmbrete numersaddsao 1',
            prioridade: 'alta',
            concluido: true
        },
        {
            icon: 'water-sharp',
            titulo: 'Lmbrete umero 2',
            prioridade: 'baixa',
            concluido: false
        },
        {
            icon: 'water-sharp',
            titulo: 'Lmbrete  numero 3',
            prioridade: 'media',
            concluido: true
        }
    ]
}

export function getTrilhas() {
    return data.trilhas;
}
export function getLembretes() {
    return data.lembretes;
}