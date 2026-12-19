

<div align="center">
  
[![Android](https://img.shields.io/badge/ANDROID-green?style=for-the-badge&logo=android&logoColor=white)](https://github.com/luanavitorino07/eden/releases/latest)
![React Native](https://img.shields.io/badge/REACT_NATIVE-20232A?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TYPESCRIPT-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

<br><br>
<img src="https://edentcc.github.io/images/logo-slogan.svg" alt="Logo do Éden" width="350" />
<br><br>
# Éden – seu app de hortas! 🌱

Aplicativo mobile que incentiva e guia a criação de hortas caseiras. 




[![Site](https://img.shields.io/badge/SITE-22a15a?style=for-the-badge&)](https://edentcc.github.io/)
[![Baixar APK](https://img.shields.io/badge/BAIXAR_APK-695249?style=for-the-badge)](https://github.com/luanavitorino07/eden/releases/latest)
[![Artigo](https://img.shields.io/badge/ARTIGO-ddedc5?style=for-the-badge)](https://edentcc.github.io/files/Éden-sistema-de-gerenciamento-de-hortas-caseiras.pdf)
[![Instagram](https://img.shields.io/badge/INSTAGRAM-eeff59?style=for-the-badge)](https://www.instagram.com/eden.tcc)
 

 
</div>

---

## Sobre o projeto

O **Éden** é um aplicativo mobile que incentiva e guia a criação de hortas caseiras, com foco em facilitar o cultivo por iniciantes, oferecendo orientações e promovendo práticas sustentáveis no dia a dia.

A proposta é tornar o cultivo uma atividade prazerosa, prática e benéfica para a saúde e o bem-estar, mesmo para quem não tem experiência ou muito espaço em casa. O projeto também integra, de forma prática e educativa, os conceitos de **sustentabilidade**, **hortoterapia** e **agroflorestamento**, com atividades e materiais informativos sobre cada tema.

Este projeto é o Trabalho de Conclusão de Curso (TCC) da Habilitação Técnica em Desenvolvimento de Sistemas da **ETEC Dr. Júlio Cardoso**.
<br>
<br>
<p align="center">
  <img src="https://edentcc.github.io/images/img-1.jpeg" width="150" alt="Tela do app Éden" />
  <img src="https://edentcc.github.io/images/img-2.jpeg" width="150" alt="Tela do app Éden" />
  <img src="https://edentcc.github.io/images/img-3.jpeg" width="150" alt="Tela do app Éden" />
  <img src="https://edentcc.github.io/images/img-4.jpeg" width="150" alt="Tela do app Éden" />
  <img src="https://edentcc.github.io/images/img-5.jpeg" width="150" alt="Tela do app Éden" />
  <br>
<br>
</p>

### Funcionalidades

- **Cadastro e login:** acesso por e-mail e senha, que guarda os dados de cada usuário.
- **Quiz inicial:** ao se cadastrar, o usuário responde perguntas sobre o espaço disponível e a experiência com hortas, e o app sugere as plantas mais adequadas ao seu perfil.
- **Novo plantio:** busca de plantas com filtros (rega, exposição solar, mês de poda, solo, flores e frutos, manutenção, se é comestível ou medicinal). Ao iniciar o cultivo, o app orienta com um passo a passo, incluindo a escolha do vaso e da terra, criando uma nova trilha de plantio.
- **Tela inicial:** mostra as trilhas de plantio iniciadas com o progresso de cada uma, lembretes de cuidado organizados por prioridade, recomendações de novas plantas e uma barra de pesquisa.
- **Minhas plantas:** visão detalhada de cada cultivo, com data de início do plantio, cuidados específicos, características gerais e benefícios para a saúde física e mental.
- **Trilhas de sustentabilidade:** trilhas, artigos e tutoriais sobre reciclagem e compostagem durante o plantio, além de receitas feitas com o que a pessoa já tem na horta.
- **Hortoterapia:** trilhas de plantio, artigos, tutoriais e sugestões de plantas terapêuticas e medicinais, para transformar o cultivo em uma prática agradável e terapêutica.
- **Configurações:** tema claro ou escuro, controle dos dados da horta e escolha do idioma.


## Tecnologias

- **React Native (Expo):** desenvolvimento multiplataforma, com um único código-fonte, voltado para Android e iOS.
- **Supabase:** banco de dados baseado em PostgreSQL, com autenticação de usuários e APIs automáticas.
- **API Perenual:** fornece os dados das plantas (guias de cuidados, taxa de crescimento, zonas de resistência e imagens), com informações de mais de 3.000 espécies.
- **API DeepL:** tradução dos conteúdos para o idioma escolhido no app.

## Como usar

Basta instalar o aplicativo no seu celular Android:

1. Acesse a página de [**Releases**](https://github.com/luanavitorino07/eden/releases/latest) do repositório.
2. Baixe o arquivo `.apk` da versão mais recente.
3. Abra o arquivo no celular e instale. Se o Android pedir, permita a instalação de apps de fontes desconhecidas.

## Como rodar o projeto (desenvolvimento)

O projeto usa [Expo](https://expo.dev/). Para executá-lo localmente, você vai precisar de uma chave de cada uma das APIs externas utilizadas:

- [**Perenual**](https://perenual.com/docs/api): dados sobre plantas.
- [**DeepL**](https://www.deepl.com/pt-BR/pro-api): tradução de conteúdo.

### Pré-requisitos

- [Node.js](https://nodejs.org/) e npm
- Aplicativo **Expo Go** no celular, ou um emulador Android configurado

### Passo a passo

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/luanavitorino07/eden.git
   cd eden
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Configure as chaves das APIs:

   - Dentro da pasta `services/`, crie o arquivo `api.tsx`.
   - Use o arquivo `services/api-example.tsx` como modelo e preencha com as suas próprias chaves da **Perenual** e da **DeepL**.
   - 

4. Inicie o projeto:

   ```bash
   npx expo start
   ```

5. Escaneie o QR Code com o Expo Go (ou pressione `a` para abrir no emulador Android).

## Estrutura do projeto

```
eden/
├── android/       # Projeto nativo Android
├── assets/        # Imagens, ícones e fontes
├── constants/     # Constantes do app
├── services/      # Integração com APIs (api-example.tsx → api.tsx)
├── src/           # Código-fonte do aplicativo
├── App.tsx        # Componente raiz
├── app.json       # Configurações do Expo
└── eas.json       # Configurações de build (EAS)
```

## Objetivos

O Éden busca promover um estilo de vida consciente, autônomo e saudável. Ao incentivar o plantio doméstico, o bem-estar físico e mental e a sensibilização ambiental, o aplicativo propõe transformar não só o ambiente da casa, mas também a conexão da pessoa com o lugar onde vive. A longo prazo, a expectativa é envolver a comunidade e contribuir para uma sociedade formada por cidadãos mais conscientes e responsáveis.

### Objetivos de Desenvolvimento Sustentável (ODS)

<p align="center">
  <img src="https://edentcc.github.io/images/ods-2.svg" width="100" alt="ODS 2" />
  <img src="https://edentcc.github.io/images/ods-3.svg" width="100" alt="ODS 3" />
  <img src="https://edentcc.github.io/images/ods-11.svg" width="100" alt="ODS 11" />
  <img src="https://edentcc.github.io/images/ods-12.svg" width="100" alt="ODS 12" />
</p>

O projeto se baseia nos seguintes ODS da ONU:

- **ODS 2 - Fome Zero e Agricultura Sustentável:** garantir segurança alimentar e produção consciente.
- **ODS 3 - Saúde e Bem-estar:** promover saúde e bem-estar com acesso para todos.
- **ODS 11 - Cidades e Comunidades Sustentáveis:** contribuir para cidades sustentáveis, acessíveis e seguras.
- **ODS 12 - Consumo e Produção Responsáveis:** assegurar o desenvolvimento humano de forma responsável, respeitando o meio ambiente.


## Autoria

Projeto desenvolvido por:

- **Laís Bembo de Freitas**: desenvolvimento do aplicativo
- **Luana Assunção Vitorino**: desenvolvimento do aplicativo
- **Pedro de Freitas Sena**: desenvolvimento do aplicativo
- **Lindicy Jheiny Souza Chagas**: artigo
- **Tais Daniely Stefani**: artigo

## Contato

- 📧 E-mail: [eden.tcc2025@gmail.com](mailto:eden.tcc2025@gmail.com)
- 💻 GitHub: [edentcc](https://github.com/edentcc)
- 📸 Instagram: [@eden.tcc](https://www.instagram.com/eden.tcc)

---

<div align="center">

🌱 Trabalho de Conclusão de Curso – Habilitação Técnica em Desenvolvimento de Sistemas – ETEC Dr. Júlio Cardoso

</div>
