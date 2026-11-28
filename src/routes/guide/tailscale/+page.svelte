<script lang="ts">
	const AGENT = 'agent-staging.infinito-italian-atelier.com';
	const AGENT_URL = `https://${AGENT}`;
	const IMG = '/guide/tailscale';
	/** One nameserver entry per name: the agent and the staging ecommerce. */
	const DOMAINS = [
		AGENT,
		'staging.infinito-italian-atelier.com',
		'api-staging.infinito-italian-atelier.com',
		'backoffice-staging.infinito-italian-atelier.com',
		'media-staging.infinito-italian-atelier.com'
	];
</script>

<svelte:head>
	<title>Guida: entrare nell'agente con Tailscale</title>
	<meta name="robots" content="noindex, nofollow" />
	<meta name="description" content="Come collegarsi all'agente Infinito con Tailscale, passo per passo." />
</svelte:head>

<main class="guida">
	<header>
		<p class="occhiello">Guida · circa 10 minuti</p>
		<h1>Entrare nell'agente con Tailscale</h1>
		<p class="intro">
			L'agente non è aperto su internet: si raggiunge solo attraverso <strong>Tailscale</strong>, una
			rete privata che collega i tuoi dispositivi al nostro server. Questa guida si fa una volta sola.
			Alla fine apri l'agente dal telefono o dal computer come un sito normale.
		</p>
		<p class="serve">
			<strong>Ti servono:</strong> l'email con l'invito di Michele, il telefono e/o il computer, 10
			minuti.
		</p>
	</header>

	<ol class="passi">
		<li>
			<h2>Installa Tailscale ed entra</h2>
			<p>
				Scarica Tailscale da <a href="https://tailscale.com/download" rel="noopener">tailscale.com/download</a>
				(computer) oppure dall'App Store o da Google Play (telefono). Aprilo e scegli
				<strong>Accedi con Google</strong>, usando lo stesso account Google su tutti i dispositivi.
			</p>
			<p class="nota">
				Se hai già Tailscale sul computer, questo passo è fatto: installalo solo sul telefono.
			</p>
			<figure>
				<img src="{IMG}/1-sito.webp" alt="Il sito di Tailscale" loading="lazy" width="1400" height="549" />
				<figcaption>Il sito di Tailscale: da qui si scarica l'app.</figcaption>
			</figure>
		</li>

		<li>
			<h2>Accetta l'invito di Michele</h2>
			<p>
				Michele ti condivide il server dell'agente, che si chiama <strong>infinito-prod</strong>. Ti
				arriva un'email da Tailscale: apri il link e accetta, con lo stesso account del passo 1.
			</p>
			<figure>
				<img src="{IMG}/2-invito.webp" alt="La finestra Share machine di Tailscale" loading="lazy" width="1000" height="751" />
				<figcaption>Così Michele ti manda l'invito (lato suo): a te arriva solo l'email.</figcaption>
			</figure>
			<p>
				Poi apri la console di Tailscale,
				<a href="https://login.tailscale.com/admin/machines" rel="noopener">login.tailscale.com/admin/machines</a>:
				tra le macchine adesso c'è anche <strong>infinito-prod</strong>. Copia il suo indirizzo, quello che
				comincia con <code>100.</code>: serve nel passo dopo.
			</p>
			<figure>
				<img src="{IMG}/3-macchina.webp" alt="La riga di infinito-prod nell'elenco Machines" loading="lazy" width="1400" height="78" />
				<figcaption>La riga di infinito-prod (qui l'indirizzo è coperto): il tuo è nella seconda colonna.</figcaption>
			</figure>
		</li>

		<li>
			<h2>Insegna a Tailscale dove sta l'agente</h2>
			<p>
				Nella console vai su <strong>DNS</strong>, scendi fino a <strong>Nameservers</strong>, premi
				<strong>Add nameserver</strong> e scegli <strong>Custom…</strong>.
			</p>
			<figure>
				<img src="{IMG}/4-aggiungi.webp" alt="Il menu Add nameserver con la voce Custom" loading="lazy" width="510" height="567" class="stretta" />
			</figure>
			<p>Compila la finestra così:</p>
			<ul>
				<li><strong>Nameserver:</strong> l'indirizzo di infinito-prod che hai copiato (<code>100.…</code>).</li>
				<li><strong>Restrict to domain:</strong> acceso.</li>
				<li><strong>Domain:</strong> <code class="copia">{AGENT}</code></li>
				<li><strong>Use with exit node:</strong> spento.</li>
			</ul>
			<p>Premi <strong>Save</strong>.</p>
			<p>
				<strong>Ripeti</strong> la stessa operazione per ognuno di questi nomi (stesso indirizzo, cambia
				solo il dominio): sono cinque in tutto.
			</p>
			<ol class="domini">
				{#each DOMAINS as d}<li><code class="copia">{d}</code></li>{/each}
			</ol>
			<figure>
				<img src="{IMG}/5-dominio.webp" alt="La finestra Add nameserver con Restrict to domain acceso" loading="lazy" width="800" height="814" class="media" />
				<figcaption>Con "Restrict to domain" acceso compare il campo Domain.</figcaption>
			</figure>
			<p class="nota">
				Perché serve: il nome dell'agente, su internet, porta da un'altra parte. Questa regola dice ai
				tuoi dispositivi di chiederlo al nostro server, e vale solo per quei nomi.
			</p>
		</li>

		<li>
			<h2>Accendi Tailscale e apri l'agente</h2>
			<p>
				Sul telefono o sul computer accendi Tailscale (deve dire <strong>Connesso</strong> /
				<strong>Connected</strong>), poi apri
				<a href={AGENT_URL} rel="noopener">{AGENT}</a>.
			</p>
			<p>
				Compare la pagina di accesso dell'agente: entra con Google oppure con nome utente e password del
				backoffice. Da lì in poi le altre guide (ChatGPT, Claude, segnalare un problema) le trovi
				dentro l'agente, nella voce <strong>Guide</strong>.
			</p>
			<p class="nota">
				Sul telefono conviene aggiungerlo alla schermata Home: iPhone → Condividi → "Aggiungi alla
				schermata Home"; Android → menu ⋮ → "Installa app".
			</p>
		</li>
	</ol>

	<section class="problemi">
		<h2>Se non funziona</h2>
		<ul>
			<li>
				<strong>La pagina non si apre o dà errore 403:</strong> controlla che Tailscale sia acceso e
				che il passo 3 sia salvato con il nome esatto.
			</li>
			<li><strong>Non vedi infinito-prod tra le macchine:</strong> l'invito non è ancora accettato; ricontrolla l'email.</li>
			<li><strong>Altro:</strong> scrivi a Michele.</li>
		</ul>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
	}
	.guida {
		--bg: #fbfaf7;
		--fg: #1d1d1b;
		--muted: #5c5a55;
		--accent: #8a4b2a;
		--card: #ffffff;
		--line: #e6e2da;
		--code: #f1ede5;
		background: var(--bg);
		color: var(--fg);
		font-family: Inter, system-ui, -apple-system, 'Segoe UI', sans-serif;
		line-height: 1.6;
		max-width: 46rem;
		margin: 0 auto;
		padding: 2.5rem 1rem 4rem;
		min-height: 100vh;
		box-sizing: border-box;
	}
	@media (prefers-color-scheme: dark) {
		.guida {
			--bg: #171614;
			--fg: #eeeae3;
			--muted: #a8a299;
			--accent: #e09a6f;
			--card: #201f1c;
			--line: #34312c;
			--code: #2a2824;
		}
		:global(body) {
			background: #171614;
		}
	}
	h1 {
		font-size: clamp(1.7rem, 5vw, 2.3rem);
		line-height: 1.2;
		margin: 0.2rem 0 1rem;
	}
	h2 {
		font-size: 1.2rem;
		margin: 0 0 0.5rem;
	}
	.occhiello {
		color: var(--accent);
		font-weight: 600;
		font-size: 0.85rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		margin: 0;
	}
	.intro {
		font-size: 1.05rem;
	}
	.serve {
		background: var(--card);
		border: 1px solid var(--line);
		border-radius: 0.6rem;
		padding: 0.75rem 1rem;
	}
	.passi {
		list-style: none;
		counter-reset: passo;
		padding: 0;
		margin: 2rem 0 0;
	}
	.passi > li {
		counter-increment: passo;
		position: relative;
		padding: 0 0 2rem 1.75rem;
		border-left: 2px solid var(--line);
		margin-left: 1rem;
	}
	.passi > li:last-child {
		border-left-color: transparent;
	}
	.passi > li::before {
		content: counter(passo);
		position: absolute;
		left: -1.05rem;
		top: -0.1rem;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		background: var(--accent);
		color: var(--bg);
		font-weight: 700;
		display: grid;
		place-items: center;
	}
	a {
		color: var(--accent);
		overflow-wrap: anywhere;
	}
	code {
		background: var(--code);
		padding: 0.1rem 0.35rem;
		border-radius: 0.3rem;
		font-size: 0.9em;
		overflow-wrap: anywhere;
	}
	.copia {
		user-select: all;
	}
	.nota {
		color: var(--muted);
		font-size: 0.93rem;
	}
	figure {
		margin: 1rem 0;
	}
	figure img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 0.5rem;
		border: 1px solid var(--line);
	}
	figure img.media {
		max-width: 26rem;
	}
	figure img.stretta {
		max-width: 16rem;
	}
	figcaption {
		color: var(--muted);
		font-size: 0.85rem;
		margin-top: 0.4rem;
	}
	ul {
		padding-left: 1.2rem;
	}
	.domini li {
		margin: 0.25rem 0;
	}
	.problemi {
		background: var(--card);
		border: 1px solid var(--line);
		border-radius: 0.6rem;
		padding: 1rem 1.25rem;
	}
</style>
