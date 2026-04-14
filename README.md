# 🎓 Welcome Site - Instituto Piaget Almada

## 📖 Sobre o Projeto
Este projeto consiste num "Welcome Site" interativo, desenvolvido no âmbito da disciplina de Multimédia, para o Instituto Piaget - Campus de Almada.

Guiado pelo lema "GET Ready for Tomorrow", o site tem como objetivo centralizar informações essenciais para novos e futuros alunos, oferecendo uma experiência de navegação acolhedora, moderna e imersiva. Através desta plataforma, os utilizadores podem explorar o campus, consultar as ofertas formativas e aceder rapidamente a serviços estudantis.

## ✨ Funcionalidades Principais
* **Página Inicial (Home):** Vídeo de fundo imersivo e botões de acesso rápido ao portal Inforestudante, navegação do campus e galeria.
* **Apresentação e Localização:** Informação sobre a fundação da instituição (1978) e um mapa interativo construído com a biblioteca Leaflet.js, permitindo alternar entre vista normal, de satélite e 3D para facilitar a navegação até ao campus.
* **Visita ao Campus:** * Integração de um vídeo de tour gravado via Drone.
  * Carrossel interativo mostrando os principais espaços (Refeitório, Biblioteca, Salas de Estudo).
  * Elemento interativo de um cubo 3D com o logótipo da instituição.
* **Oferta Formativa Dinâmica:** Secção detalhada que divide os cursos oferecidos no campus de Almada em:
  * **CTeSP:** Tecnologias, Gestão, Intervenção Social e Saúde.
  * **Licenciaturas:** Engenharia Informática, Psicologia, Fisioterapia, entre outras.
  * **Mestrados:** Especializações em Educação, Psicologia e Gestão.
  * **Pós-Graduações:** Foco em Cibersegurança, Liderança e Educação Especial.
* **Galeria Multimédia:** Grelhas de imagens organizadas por "Vida Académica" (praxes, atuações) e "Vistas do Piaget".
* **Contactos Úteis:** Informação centralizada com morada, emails, telefones e os horários de atendimento dos Serviços Académicos.

## 🛠️ Tecnologias e Ferramentas Utilizadas
* **HTML5:** Estruturação de todas as 9 páginas do projeto.
* **CSS3:** Estilização global (`style.css`), reset de margens (`reset.css`) e estilos específicos para detalhe de cursos (`estilo.css`). Inclui flexbox, CSS Grid e animações 3D.
* **JavaScript (ES6):** Implementação da lógica do menu hamburger, controlos de vídeo, carrossel de imagens, janelas modais e interatividade do mapa.
* **Leaflet.js:** Biblioteca JavaScript open-source utilizada para renderizar o mapa interativo na página "Sobre".
* **FontAwesome (v6):** Utilização de ícones vetoriais em botões, categorias de cursos e links de redes sociais.

## 📂 Estrutura de Ficheiros
O repositório está organizado da seguinte forma:

```plaintext
├── css/
│   ├── reset.css          # Reset de estilos padrão
│   ├── style.css          # Estilos principais do site
│   └── estilo.css         # Estilos específicos das páginas de detalhe dos cursos
├── js/
│   └── script.js          # Lógica de interatividade (menu, modais, vídeos, mapas)
├── midia/                 # Logótipos, vídeos de fundo e vídeos do campus
├── Galeria/               # Imagens da vida académica e instalações
├── index.html             # Página inicial (Welcome)
├── sobre.html             # Informação da instituição e mapa interativo
├── campus.html            # Tour pelo campus, carrossel e cubo 3D
├── galeria.html           # Grelhas de fotografias
├── curso.html             # Página principal da oferta formativa
├── ctesp-almada.html      # Detalhes dos CTeSP
├── licenciaturas-almada.html # Detalhes das Licenciaturas
├── mestrados-almada.html  # Detalhes dos Mestrados
├── pos-graduacoes-almada.html# Detalhes das Pós-Graduações
└── contatos.html          # Contactos e horários


🚀 Como Executar o Projeto Localmente
Clonar o repositório:

Bash
git clone https://github.com/alexandredgomes/Welcome-Site-Piaget-Almada.git
Abrir a pasta do projeto:
Navega até à diretoria onde clonaste o repositório.

Executar no Browser:
Basta dar duplo clique no ficheiro index.html para abrir o site no teu navegador predefinido.
Opcional: Para uma melhor experiência e evitar problemas com carregamento de ficheiros locais (CORS), recomenda-se a utilização da extensão Live Server no VS Code.

## 👥 Equipa de Desenvolvimento

Este projeto foi desenvolvido por:

* **Alexandre Daniel Gomes** - [GitHub](https://github.com/alexandredgomes) | [LinkedIn](https://linkedin.com/in/teu-perfil)
* **Pedro Firmino** - [GitHub](https://github.com/utilizador-do-pedro) | [LinkedIn](https://linkedin.com/in/perfil-do-pedro)

Nota: Este é um projeto académico criado para fins de avaliação na disciplina de Multimédia. Todos os direitos de imagem e marca pertencem ao Instituto Piaget.