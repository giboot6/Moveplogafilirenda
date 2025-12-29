```markdown
# 044 Luiza — Site de Afiliados (estático)

Conteúdo:
- index.html — página principal com toda a estrutura e conteúdo em Português (atualizado com seção "Site de Comparação com Marketing de Afiliados" e botão flutuante de WhatsApp).
- assets/styles.css — estilos responsivos (atualizado para suportar o botão flutuante).
- assets/script.js — rastreamento local de cliques e vendas simuladas (atualizado para registrar cliques no botão WhatsApp como 'whatsapp-support').

Botão WhatsApp
- Número utilizado: +55 12 98859-0174 (link gerado para https://wa.me/5512988590174).
- Comportamento: botão flutuante no canto inferior direito. Em desktop/mobile abre WhatsApp Web ou app em nova aba. Também registra localmente o clique (id: `whatsapp-support`).

Como usar / Deploy
1. Hospedagem estática:
   - Copie a pasta para sua hospedagem (ex: Netlify, Vercel, GitHub Pages, ou pasta pública do seu servidor).
   - Certifique-se que `index.html` e a pasta `assets/` mantenham a mesma estrutura.

2. Converter para WordPress:
   - Cole o HTML no editor ou crie um template. Copie CSS/JS para o tema e enfileire.
   - Ajuste o link do WhatsApp se desejar outro número ou mensagem padrão.

Notas técnicas e recomendações
- O rastreamento é feito via localStorage apenas para testes. Em produção envie eventos para servidor/analytics.
- Para garantir rastreamento e conversão em produção, crie redirecionadores do tipo `/r/:produto` que registrem o clique no servidor antes de redirecionar ao afiliado.
- Se quiser trocar o número do WhatsApp, altere o href do elemento `#whatsapp-float` no `index.html` (use o formato wa.me/55<DDD><telefone> sem símbolos).

Próximos passos que posso fazer por você
- Gerar o ZIP com todos os arquivos (pronto para upload).
- Converter o layout para um template WordPress (arquivos PHP + functions.php).
- Implementar endpoint server-side para registro centralizado de cliques/vendas (Node/PHP).
```