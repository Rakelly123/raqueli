<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Solo Rico: O Futuro do Agro Sustentável</title>
    <style>
        :root {
            --verde-escuro: #1b4332;
            --verde-claro: #2d6a4f;
            --terra: #6d4c41;
            --bege: #f8f9fa;
        }

        body {
            font-family: 'Segoe UI', Arial, sans-serif;
            margin: 0;
            line-height: 1.6;
            color: #333;
            background-color: #f0f4f0;
        }

        header {
            background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), 
                        url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1350&q=80');
            background-size: cover;
            background-position: center;
            color: white;
            text-align: center;
            padding: 120px 20px;
        }

        .container {
            max-width: 1100px;
            margin: auto;
            padding: 20px;
        }

        .section-title {
            text-align: center;
            color: var(--verde-escuro);
            font-size: 2rem;
            margin-bottom: 40px;
        }

        /* Grid de Informações */
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 25px;
            margin-bottom: 50px;
        }

        .card {
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.05);
            border-top: 5px solid var(--verde-claro);
            transition: transform 0.3s;
        }

        .card:hover {
            transform: translateY(-5px);
        }

        .card h3 {
            color: var(--terra);
            margin-top: 0;
        }

        /* Seção Imagem + Texto */
        .feature {
            display: flex;
            align-items: center;
            gap: 40px;
            background: white;
            padding: 40px;
            border-radius: 15px;
            margin-bottom: 50px;
            flex-wrap: wrap;
        }

        .feature img {
            flex: 1;
            min-width: 300px;
            border-radius: 10px;
            max-height: 400px;
            object-fit: cover;
        }

        .feature-text {
            flex: 1;
            min-width: 300px;
        }

        footer {
            background: var(--verde-escuro);
            color: white;
            text-align: center;
            padding: 40px 20px;
            margin-top: 60px;
        }

        .cta-button {
            background: var(--verde-claro);
            color: white;
            padding: 12px 25px;
            border: none;
            border-radius: 5px;
            text-decoration: none;
            font-weight: bold;
        }
    </style>
</head>
<body>

    <header>
        <h1>Preservação do Solo</h1>
        <p>Garantindo a produtividade de hoje sem comprometer o amanhã.</p>
    </header>

    <div class="container">
        
        <section>
            <h2 class="section-title">Por que preservar o solo?</h2>
            <div class="feature">
                <div class="feature-text">
                    <p>O solo não é apenas "terra"; é um organismo vivo. Sem a preservação dos recursos naturais, o solo sofre <strong>erosão, compactação e perda de nutrientes</strong>, tornando a produção agrícola impossível a longo prazo.</p>
                    <p>Preservar é garantir a segurança alimentar global e a sobrevivência econômica do produtor rural.</p>
                </div>
                <img src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80" alt="Mãos segurando terra fértil">
            </div>
        </section>

        <h2 class="section-title">Como aplicar na prática?</h2>
        <div class="grid">
            <div class="card">
                <h3>Plantio Direto</h3>
                <p>Cultivo sobre os restos da colheita anterior, sem revirar a terra. Isso protege o solo contra a chuva e o sol forte.</p>
            </div>
            <div class="card">
                <h3>Rotação de Culturas</h3>
                <p>Alternar diferentes espécies (como soja e milho) para renovar os nutrientes de forma natural e evitar pragas.</p>
            </div>
            <div class="card">
                <h3>Curvas de Nível</h3>
                <p>Preparar o terreno seguindo a inclinação do relevo para impedir que a água da chuva leve a camada fértil embora.</p>
            </div>
        </div>

        <section>
            <h2 class="section-title">Vantagens e Impacto Positivo</h2>
            <div class="grid">
                <div class="card" style="border-top-color: var(--terra);">
                    <h3>Economia Real</h3>
                    <p>Um solo rico precisa de menos fertilizantes químicos caros, aumentando a margem de lucro do produtor.</p>
                </div>
                <div class="card" style="border-top-color: var(--terra);">
                    <h3>Resiliência Climática</h3>
                    <p>Solos bem cuidados retêm mais água, ajudando a plantação a sobreviver melhor em períodos de seca.</p>
                </div>
                <div class="card" style="border-top-color: var(--terra);">
                    <h3>Equilíbrio Ambiental</h3>
                    <p>Ajuda na captura de carbono e protege os lençóis freáticos, garantindo água limpa para todos.</p>
                </div>
            </div>
        </section>

    </div>

    <footer>
        <h3>Agro Forte: Futuro Sustentável</h3>
        <p>Desenvolvido para a plataforma GitHub Pages - Conscientização Agrícola</p>
    </div>

</body>
</html>
