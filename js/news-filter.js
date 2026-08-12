/* ==========================================================================
   CAFELAB COLOMBIA - NEWS & ARTICLE READER MODAL ENGINE
   ========================================================================== */

const newsData = [
  {
    id: 'noticia-1',
    title: 'CafeLab Colombia galardonado como "Mejor Escuela del Mundo 2023" en Acción Ambiental',
    date: '15 de Noviembre, 2023',
    category: 'Premios',
    image: 'assets/images/hero_award.jpg',
    excerpt: 'El jurado internacional de T4 Education premió a la IEM Montessori de Pitalito por su impacto en la reducción de residuos del café y desarrollo sostenible.',
    content: `
      <p>En una histórica ceremonia transmitida a nivel global, la <strong>Institución Educativa Municipal Montessori (Sede San Francisco, Pitalito, Huila)</strong> fue proclamada como la ganadora absoluta del <em>World’s Best School Prize 2023</em> en la categoría de Acción Ambiental.</p>
      <p>El jurado internacional destacó cómo la comunidad educativa transformó una problemática crítica en el Huila —donde el 95% de los subproductos del beneficio del café terminaban contaminando las fuentes hídricas— en una oportunidad pedagógica de investigación científica y economía circular.</p>
      <blockquote style="border-left: 4px solid var(--clr-gold); padding-left: 1rem; margin: 1.5rem 0; font-style: italic; color: var(--clr-espresso);">
        "Este reconocimiento demuestra que las escuelas rurales públicas en Colombia pueden liderar la ciencia, la sostenibilidad y el emprendimiento a nivel mundial." — Profesor Ramón Majé Floriano, líder de CafeLab.
      </blockquote>
      <p>Gracias a este reconocimiento, la institución ha recibido invitaciones para presentar su modelo PRAE en escenarios educativos de América Latina, Europa y Asia.</p>
    `
  },
  {
    id: 'noticia-2',
    title: 'Estudiantes investigan conversión de pulpa de café en briquetas de energía renovable',
    date: '28 de Febrero, 2024',
    category: 'Investigación',
    image: 'assets/images/hero_lab.jpg',
    excerpt: 'El semillero científico escolar desarrolló un proceso de densificación de pulpa deshidratada para sustituir la leña en cocinas rurales.',
    content: `
      <p>Los estudiantes del semillero de investigación CafeLab en la sede San Francisco completaron con éxito la fase de pruebas de prototipos de briquetas ecológicas elaboradas a partir de la pulpa de café fermentada y aglomerante vegetal natural.</p>
      <p>Las pruebas calorimétricas realizadas en los laboratorios del proyecto demostraron un alto poder calorífico con baja emisión de humo, convirtiéndose en una solución eficiente para prevenir la deforestación y reducir el uso de carbón de leña en las zonas cafeteras de Pitalito.</p>
      <p>Actualmente el proyecto avanza hacia la fase de transferencia tecnológica con familias caficultoras del corregimiento.</p>
    `
  },
  {
    id: 'noticia-3',
    title: 'Gobierno de Corea del Sur dota Aula Integrada TIC a la IEM Montessori San Francisco',
    date: '10 de Mayo, 2024',
    category: 'Educación',
    image: 'assets/images/hero_farm.jpg',
    excerpt: 'Una inversión tecnológica superior a los $1.200 millones fortalece el modelo STEM y la investigación en bioeconomía del proyecto CafeLab.',
    content: `
      <p>Con la presencia de delegados del Ministerio de Educación de Corea del Sur y autoridades del departamento del Huila, se inauguró oficialmente la nueva <strong>Aula Integrada a las TIC</strong> en la sede rural San Francisco de la IEM Montessori.</p>
      <p>La dotación incluye impresoras 3D, sensores de medición ambiental de precisión, microscopios digitales de última generación y estaciones meteorológicas para el análisis en tiempo real de los cultivos y procesos de tratamiento del mucílago del café.</p>
      <p>Este espacio potenciará la capacidad investigativa de más de 500 estudiantes de educación básica y media fortaleciendo el programa CafeLab.</p>
    `
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initNewsModals();
});

function initNewsModals() {
  const readMoreBtns = document.querySelectorAll('.js-read-news');
  readMoreBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const newsId = btn.getAttribute('data-id');
      const item = newsData.find(n => n.id === newsId);
      if (item) {
        openNewsModal(item);
      }
    });
  });
}

function openNewsModal(item) {
  let modal = document.getElementById('newsArticleModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'newsArticleModal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-content">
      <button class="modal-close-btn" onclick="closeNewsModal()">&times;</button>
      <span class="badge badge-green" style="margin-bottom:0.75rem;">${item.category}</span>
      <h2 style="font-size: 1.6rem; color: var(--clr-espresso); margin-bottom: 0.5rem;">${item.title}</h2>
      <p style="font-size:0.85rem; color:var(--clr-amber); font-weight:600; margin-bottom: 1.2rem;">📅 ${item.date} | CafeLab Colombia - IEM Montessori</p>
      <div style="border-radius: var(--radius-md); overflow:hidden; margin-bottom: 1.5rem; max-height: 300px;">
        <img src="${item.image}" alt="${item.title}" style="width:100%; height:100%; object-fit:cover;">
      </div>
      <div class="article-body-text" style="color: var(--clr-dark); line-height:1.7;">
        ${item.content}
      </div>
      <div style="margin-top: 2rem; border-top: 1px solid var(--clr-border); padding-top: 1rem; text-align: right;">
        <button class="btn btn-outline" onclick="closeNewsModal()">Cerrar Lectura</button>
      </div>
    </div>
  `;

  modal.classList.add('is-open');
}

function closeNewsModal() {
  const modal = document.getElementById('newsArticleModal');
  if (modal) {
    modal.classList.remove('is-open');
  }
}
