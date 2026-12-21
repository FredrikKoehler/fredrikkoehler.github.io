(function () {
  var data = window.SLAKT_DATA;
  if (!data) {
    return;
  }

  var branch = data.branches[0];
  var generations = branch.generations.slice();

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text) {
      node.textContent = text;
    }
    return node;
  }

  function statusLabel(generation) {
    return (
      generation.statusLabel ||
      data.statusLabels[generation.status] ||
      generation.status
    );
  }

  function isVerified(generation) {
    return generation.status === "belagt";
  }

  function fillParagraphs(container, paragraphs) {
    container.innerHTML = "";
    paragraphs.forEach(function (text) {
      container.appendChild(el("p", "", text));
    });
  }

  function sourceItem(source) {
    var item = el("li");
    if (source.url) {
      var link = el("a", "", source.citation || source.label);
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      item.appendChild(link);
    } else {
      item.textContent = source.citation || source.label;
    }
    return item;
  }

  function renderHeader() {
    document.title = data.meta.documentTitle;
    document.getElementById("page-title").textContent = data.meta.title;
    document.getElementById("page-subtitle").textContent = data.meta.subtitle;
    document.getElementById("page-updated").textContent =
      "Senast uppdaterad: " + data.meta.updated;
    document.querySelector(".footer p").textContent =
      "Senast uppdaterad: " + data.meta.updated;
  }

  function renderDiscovery() {
    document.getElementById("upptackten-rubrik").textContent =
      data.discovery.heading;
    fillParagraphs(
      document.getElementById("discovery-copy"),
      data.discovery.paragraphs
    );
    document.getElementById("legend-note").textContent = data.discovery.legend;
  }

  function renderTree(filter) {
    var tree = document.getElementById("family-tree");
    var visible = generations.filter(function (generation) {
      return filter === "all" || isVerified(generation);
    });

    tree.innerHTML = "";
    tree.setAttribute(
      "aria-label",
      filter === "all"
        ? "Släktträd med 7 led"
        : "Släktträd med 5 helt belagda led"
    );

    visible.forEach(function (generation, index) {
      var card = el("article", "tree-card status-" + generation.status);
      card.appendChild(el("p", "led", "Led " + generation.led));
      card.appendChild(el("h3", "", generation.names));
      card.appendChild(el("p", "role", generation.role));
      card.appendChild(
        el("p", "badge badge-" + generation.status, statusLabel(generation))
      );
      card.appendChild(el("p", "tree-summary", generation.treeSummary));
      tree.appendChild(card);

      if (index < visible.length - 1) {
        var next = visible[index + 1];
        var verifiedLink = isVerified(generation) && isVerified(next);
        tree.appendChild(
          el("div", "connector" + (verifiedLink ? "" : " connector-hypothesis"))
        );
      }
    });
  }

  function renderGenerations() {
    var wrap = document.getElementById("generation-cards");
    wrap.innerHTML = "";

    generations
      .slice()
      .reverse()
      .forEach(function (generation) {
        var card = el("article", "gen-card status-" + generation.status);
        card.id = generation.id;
        card.appendChild(el("p", "led", "Led " + generation.led));
        card.appendChild(el("h3", "", generation.names));
        card.appendChild(el("p", "role", generation.role));
        card.appendChild(
          el("p", "badge badge-" + generation.status, statusLabel(generation))
        );

        var details = el("div", "details");
        generation.details.forEach(function (text) {
          details.appendChild(el("p", "", text));
        });
        card.appendChild(details);

        if (generation.remaining) {
          card.appendChild(el("p", "remaining", generation.remaining));
        }

        if (generation.sources && generation.sources.length) {
          var sources = el("div", "sources");
          sources.appendChild(el("p", "source-kicker", "Källor"));
          var list = el("ul");
          generation.sources.forEach(function (source) {
            list.appendChild(sourceItem(source));
          });
          sources.appendChild(list);
          card.appendChild(sources);
        }

        wrap.appendChild(card);
      });
  }

  function renderSources() {
    document.getElementById("kallor-rubrik").textContent =
      data.sourcesSection.heading;
    document.getElementById("sources-intro").textContent =
      data.sourcesSection.intro;

    var list = document.getElementById("source-list");
    list.innerHTML = "";
    data.archiveLinks.forEach(function (source) {
      var item = el("li");
      var link = el("a", "", source.label);
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      item.appendChild(link);
      list.appendChild(item);
    });
  }

  function setFilter(filter) {
    var buttons = document.querySelectorAll("#tree-filter button");
    buttons.forEach(function (button) {
      var pressed = button.getAttribute("data-filter") === filter;
      button.setAttribute("aria-pressed", pressed ? "true" : "false");
    });
    renderTree(filter);
  }

  function bindFilter() {
    document
      .getElementById("tree-filter")
      .addEventListener("click", function (event) {
        var button = event.target.closest("button[data-filter]");
        if (!button) {
          return;
        }
        setFilter(button.getAttribute("data-filter"));
      });
  }

  function renderPage() {
    renderHeader();
    renderDiscovery();
    document.getElementById("slakttrad-rubrik").textContent = data.tree.heading;
    document.getElementById("tree-intro").textContent = data.tree.intro;
    document.getElementById("filter-label").textContent = data.tree.filterLabel;
    document.querySelector(
      '#tree-filter button[data-filter="all"]'
    ).textContent = data.tree.filterAll;
    document.querySelector(
      '#tree-filter button[data-filter="verified"]'
    ).textContent = data.tree.filterVerified;
    document.getElementById("generationer-rubrik").textContent =
      data.generationsSection.heading;
    document.getElementById("generations-intro").textContent =
      data.generationsSection.intro;
    document.getElementById("fel-trad-rubrik").textContent =
      data.errorSection.heading;
    fillParagraphs(
      document.getElementById("error-copy"),
      data.errorSection.paragraphs
    );
    renderTree("all");
    renderGenerations();
    renderSources();
    bindFilter();
  }

  renderPage();
})();
