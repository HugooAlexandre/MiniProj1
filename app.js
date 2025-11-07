// Cria a aplicação Vue
const app = Vue.createApp({
    // A função data() retorna o estado inicial da aplicação
    data() {
        return {
            // 'activeSection' controla qual a secção que está visível
            // O valor inicial é 'quem-sou-eu', então a primeira secção será mostrada ao carregar a página
            activeSection: 'quem-sou-eu' 
        };
    },
    // 'methods' contém as funções que podemos chamar a partir do HTML
    methods: {
        // Esta função é chamada quando um link da navegação é clicado
        changeSection(sectionName) {
            // Atualiza o valor de 'activeSection' com o nome da secção clicada
            console.log("Mudando para a secção:", sectionName);
            this.activeSection = sectionName;
        }
    }
});

// Monta a aplicação Vue no elemento HTML com o id 'app'
app.mount('#app');