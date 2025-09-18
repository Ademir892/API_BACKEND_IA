# API_IA

Comparador de IAs
Um projeto completo que consiste em um front-end (React) e um back-end (Node.js) para consultar, comparar e exibir as respostas de duas inteligências artificiais (GPT e Gemini) para uma mesma pergunta.

Funcionalidades
Interface Intuitiva: Um front-end simples e responsivo que permite ao usuário enviar uma pergunta.

Consulta Dupla: O back-end envia a mesma pergunta simultaneamente para as APIs do GPT e Gemini.

Exibição de Resultados: As respostas das duas IAs são apresentadas lado a lado, facilitando a comparação.

Tecnologias Utilizadas
Front-end
React: Biblioteca JavaScript para a interface de usuário.

Axios: Para fazer requisições HTTP ao back-end.

Back-end
Node.js: Ambiente de execução JavaScript.

Express: Framework para a construção da API.

Axios: Para fazer as requisições às APIs do GPT e Gemini.

dotenv: Para gerenciar as chaves de API com segurança.

cors: Para permitir a comunicação entre o front-end e o back-end.

Como Executar o Projeto
Siga os passos abaixo para configurar e rodar o projeto completo em sua máquina.

1. Configuração do Back-end
Primeiro, navegue até a pasta do back-end.

Bash

cd back-end
Instale as dependências:

Bash

npm install
Configure suas chaves de API:
Crie um arquivo .env na raiz da pasta back-end e adicione suas chaves:

Fragmento do código

GEMINI_API_KEY=sua_chave_do_gemini_aqui
GPT_API_KEY=sua_chave_do_gpt_aqui
Inicie o servidor:

Bash

node index.js
O servidor estará rodando em http://localhost:4000.

2. Configuração do Front-end
Abra uma nova janela do terminal e navegue até a pasta do front-end.

Bash

cd front-end
Instale as dependências:

Bash

npm install
Inicie o aplicativo React:

Bash

npm start
O aplicativo será aberto em seu navegador em http://localhost:3000.

Uso da Aplicação
Com ambos os servidores (front-end e back-end) rodando, basta acessar http://localhost:3000 em seu navegador. Digite uma pergunta no campo de texto e clique em "Enviar" para ver as respostas do GPT e do Gemini.
