//COMPOSANT 1
class PokemonCard extends HTMLElement {

    static get observedAttributes() {
        return ['firstname', 'type', 'PV', 'color'];
    }

    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const firstname = this.getAttribute("firstname");
        const type = this.getAttribute("type");
        const PV = this.getAttribute("PV");
        const color = this.getAttribute("color");

        

        this.shadowRoot.innerHTML = `
            <style>
                .card {
                    border: 2px solid #333;
                    border-radius: 8px;
                    padding: 12px;
                    width: 200px;
                    margin: 10px;
                }
                header {
                    height: 40px;
                }
            </style>

            <div class="card">
                <header style="background:${color}"></header>
                <article>
                    <p>Nom : <strong>${firstname}</strong></p>
                    <p>Type : <strong>${type}</strong></p>
                    <p>PV : <strong>${PV}</strong></p>
                </article>
            </div>
        `;

        this.addEventListener('pokemonCapturer', (e) => {
            this.dispatchEvent(new CustomEvent("userSelected", {
                detail: e.detail,
                bubbles: true
            }));
        });
    }
}

customElements.define("ui-card", PokemonCard);

//COMPOSANT 2
class PokeBall extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <button>Capturer</button>
        `;

        this.shadowRoot.querySelector('button')
            .addEventListener('click', () => {
                const pokemon = JSON.parse(this.getAttribute('pokemon'));

                this.dispatchEvent(new CustomEvent("pokemonCapturer", {
                    detail: pokemon,
                    bubbles: true,
                    composed: true
                }));
            });
    }
}

customElements.define("poke-ball", PokeBall);