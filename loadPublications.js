function loadPublications(div_id, selected = false, workshop = null, working = null) {
    fetch("publications/publications.yaml")
    .then(response => response.text())
    .then(text => {

        const papers = jsyaml.load(text).filter(p =>
            (!selected || p.selected) &&
            (workshop === null || Boolean(p.workshop) === workshop) &&
            (working === null || Boolean(p.working) === working)
        );
        

        document.getElementById(div_id).innerHTML =
            papers.map(p => {

                const awards = [].concat(p.award || []);

                const links = [
                    ...(p.url ? [{name: "pdf", url: p.url}] : []),
                    ...[].concat(p.blog || []).map(url => ({name: "blog", url})),
                    ...[].concat(p.talk || []).map(url => ({name: "talk", url})),
                    ...[].concat(p.other || [])
                ];

                return `
                    <article class="publication">
                        ${p.image ? `
                            ${p.url
                                ? `<a href="${p.url}" target="_blank"><img src="${p.image}" alt="paper thumbnail"></a>`
                                : `<img src="${p.image}" alt="paper thumbnail">`
                            }
                        ` : ""}

                        <div class="publication-info">
                            <p class="publication-title">
                                ${p.url
                                    ? `<a href="${p.url}" target="_blank">${p.title}</a>`
                                    : p.title
                                }
                            </p>

                            <p class="publication-authors">${p.authors}</p>

                            ${p.venue || awards.length ? `
                                <p class="publication-venue">
                                    ${p.venue || ""}
                                    ${awards.map(award =>
                                        `<span class="paper-award-label">${award}</span>`
                                    ).join(" ")}
                                </p>
                            ` : ""}

                            ${links.length ? `
                                <p class="publication-link">
                                    ${links.map(link =>
                                        `<a href="${link.url}" target="_blank">${link.name}</a>`
                                    ).join(" &middot; ")}
                                </p>
                            ` : ""}
                        </div>
                    </article>
                `;
            }).join("");
    });
}


function loadPolicy(div_id, yaml) {
  fetch(yaml)
    .then(response => response.text())
    .then(text => {
      const policies = jsyaml.load(text);

      document.getElementById(div_id).innerHTML = policies.map(p => `
        <article class="policy">
          <p>${p.url ? `<a href="${p.url}" target="_blank">${p.title}</a>` : p.title}</p>
          <p>${p.authors}</p>
          ${p.venue ? `<p>${p.venue}</p>` : ''}
        </article>
      `).join('');
    });
}
