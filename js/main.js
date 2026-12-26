const invitation = document.getElementById("invitation");
const openButton = document.getElementById("open-invitation");

const musicButton = document.getElementById("music-button");

const previousPageButton =
    document.getElementById("previous-page");

const nextPageButton =
    document.getElementById("next-page");

const pageIndicator =
    document.getElementById("page-indicator");

const book =
    document.getElementById("book");


/* =========================================================
   ESTADO
========================================================= */

/*
    0 = página esquerda
    1 = página central
    2 = página direita
*/

let invitationOpened = false;
let currentPage = 1;
let musicPlaying = false;


/* =========================================================
   ABRIR CONVITE
========================================================= */

openButton.addEventListener("click", () => {

    // Evita clicar novamente durante a abertura
    if (invitationOpened) {
        return;
    }
    toggleMusic(true);
    invitationOpened = true;

    /*
        Inicia a animação da carta.
    */
    invitation.classList.add("opening");

    /*
        O CSS da carta utiliza aproximadamente 2.5s
        para completar a abertura.
    */
    setTimeout(() => {

        /*
            Mostra o livro somente depois
            da carta ter aberto.
        */
        invitation.classList.add("opened");

        /*
            Começa sempre na página central.
        */
        showPage(1);

    }, 2500);

});


/* =========================================================
   MOSTRAR PÁGINA
========================================================= */

function showPage(pageIndex) {

    if (pageIndex < 0) {
        pageIndex = 0;
    }

    if (pageIndex > 2) {
        pageIndex = 2;
    }

    currentPage = pageIndex;

    // Reseta a posição de rolagem de todas as páginas para o topo
    const pages = book.querySelectorAll(".book-page");
    pages.forEach((page) => {
        page.scrollTop = 0;
    });
    book.scrollTop = 0;

    book.classList.remove(
        "show-left",
        "show-center",
        "show-right"
    );

    requestAnimationFrame(() => {

        if (currentPage === 0) {
            book.classList.add("show-left");
        } else if (currentPage === 1) {
            book.classList.add("show-center");
        } else if (currentPage === 2) {
            book.classList.add("show-right");
        }

        // Garante o topo novamente após a aplicação da classe
        const activePage = book.querySelector(
            currentPage === 0
                ? ".book-page-left"
                : currentPage === 1
                ? ".book-page-center"
                : ".book-page-right"
        );
        if (activePage) {
            activePage.scrollTop = 0;
        }

        updateNavigation();

    });

}


/* =========================================================
   PRÓXIMA PÁGINA
========================================================= */

nextPageButton.addEventListener("click", () => {

    if (!invitationOpened) {
        return;
    }

    if (currentPage >= 2) {
        return;
    }

    showPage(currentPage + 1);

});


/* =========================================================
   PÁGINA ANTERIOR
========================================================= */

previousPageButton.addEventListener("click", () => {

    if (!invitationOpened) {
        return;
    }

    if (currentPage <= 0) {
        return;
    }

    showPage(currentPage - 1);

});


/* =========================================================
   ATUALIZAR NAVEGAÇÃO
========================================================= */

function updateNavigation() {

    if (currentPage === 0) {
        previousPageButton.style.visibility = "hidden";
    } else {
        previousPageButton.style.visibility = "visible";
    }

    if (currentPage === 2) {
        nextPageButton.style.visibility = "hidden";
    } else {
        nextPageButton.style.visibility = "visible";
    }

    const indicators =
        pageIndicator.querySelectorAll(".indicator");

    indicators.forEach((indicator, index) => {
        indicator.classList.toggle(
            "active",
            index === currentPage
        );
    });

}

/* =========================================================
   MÚSICA
========================================================= */

const weddingMusic = document.getElementById("wedding-music");

function toggleMusic(forcePlay = null) {
    if (!weddingMusic) return;

    const shouldPlay = forcePlay !== null ? forcePlay : !musicPlaying;

    if (shouldPlay) {
        try {
            weddingMusic.volume = 0.4; // No iOS é ignorado, mas no Android/PC mantém 40%
        } catch (e) {}

        const playPromise = weddingMusic.play();
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    musicPlaying = true;
                    musicButton.textContent = "◼";
                    musicButton.setAttribute("aria-label", "Pausar música");
                })
                .catch((err) => {
                    console.log("Reprodução aguardando interação:", err);
                    musicPlaying = false;
                    musicButton.textContent = "♫";
                    musicButton.setAttribute("aria-label", "Ativar música");
                });
        }
    } else {
        weddingMusic.pause();
        musicPlaying = false;
        musicButton.textContent = "♫";
        musicButton.setAttribute("aria-label", "Ativar música");
    }
}

// Evento do botão de música (tocar / pausar)
if (musicButton) {
    musicButton.addEventListener("click", () => {
        toggleMusic();
    });
}

/* =========================================================
   GALERIA DE FOTOS E VÍDEOS
========================================================= */

const galleryMainButton = document.getElementById("gallery-main-button");
const galleryMainImage = document.getElementById("gallery-main-image");
const galleryMainVideo = document.getElementById("gallery-main-video");

const galleryThumbnails = document.querySelectorAll(".gallery-thumb");
const galleryCurrent = document.getElementById("gallery-current");
const galleryTotal = document.getElementById("gallery-total");


/* =========================================================
   MODAL DA GALERIA
========================================================= */

const galleryModal = document.getElementById("gallery-modal");
const galleryModalImage = document.getElementById("gallery-modal-image");
const galleryModalVideo = document.getElementById("gallery-modal-video");
const galleryModalClose = document.getElementById("gallery-close");
const galleryModalPrev = document.getElementById("gallery-modal-prev");
const galleryModalNext = document.getElementById("gallery-modal-next");
const galleryModalCurrent = document.getElementById("gallery-modal-current");
const galleryModalTotal = document.getElementById("gallery-modal-total");


/* =========================================================
   ESTADO DA GALERIA
========================================================= */

let galleryCurrentIndex = 0;

const galleryItems = Array.from(galleryThumbnails).map((thumbnail) => {
    const src = thumbnail.dataset.image || "";
    const isVideo =
        thumbnail.dataset.type === "video" ||
        src.toLowerCase().endsWith(".mp4");

    return {
        src,
        alt: thumbnail.dataset.alt || "Beatriz e Eiti",
        isVideo
    };
});

const galleryTotalImages = galleryItems.length;

if (galleryTotal) galleryTotal.textContent = galleryTotalImages;
if (galleryModalTotal) galleryModalTotal.textContent = galleryTotalImages;


/* =========================================================
   VERIFICAÇÃO
========================================================= */

console.log("Galeria:", {
    galleryMainButton,
    galleryMainImage,
    galleryThumbnails,
    galleryCurrent,
    galleryTotal,
    galleryModal,
    galleryModalImage,
    galleryModalClose,
    galleryModalPrev,
    galleryModalNext,
    galleryModalCurrent,
    galleryModalVideo,
    galleryModalTotal
});


/* =========================================================
   MOSTRAR FOTO OU VÍDEO
========================================================= */

function showGalleryImage(index) {
    if (galleryTotalImages === 0) return;

    if (index < 0) index = galleryTotalImages - 1;
    if (index >= galleryTotalImages) index = 0;

    galleryCurrentIndex = index;
    const item = galleryItems[galleryCurrentIndex];

    // Área principal
    if (item.isVideo) {
        if (galleryMainImage) galleryMainImage.style.display = "none";
        if (galleryMainVideo) {
            galleryMainVideo.style.display = "block";
            galleryMainVideo.src = item.src;
        }
    } else {
        if (galleryMainVideo) {
            galleryMainVideo.pause();
            galleryMainVideo.style.display = "none";
            galleryMainVideo.src = "";
        }
        if (galleryMainImage) {
            galleryMainImage.style.display = "block";
            galleryMainImage.src = item.src;
            galleryMainImage.alt = item.alt;
        }
    }

    // Modal (só carrega o vídeo no modal se o modal estiver aberto)
    const modalOpen = galleryModal && galleryModal.classList.contains("open");
    if (item.isVideo) {
        if (galleryModalImage) galleryModalImage.style.display = "none";
        if (galleryModalVideo) {
            galleryModalVideo.style.display = "block";
            if (modalOpen) {
                galleryModalVideo.src = item.src;
            }
        }
    } else {
        if (galleryModalVideo) {
            galleryModalVideo.pause();
            galleryModalVideo.style.display = "none";
            galleryModalVideo.src = "";
        }
        if (galleryModalImage) {
            galleryModalImage.style.display = "block";
            galleryModalImage.src = item.src;
            galleryModalImage.alt = item.alt;
        }
    }

    if (galleryCurrent) galleryCurrent.textContent = galleryCurrentIndex + 1;
    if (galleryModalCurrent) galleryModalCurrent.textContent = galleryCurrentIndex + 1;

    galleryThumbnails.forEach((thumbnail, thumbnailIndex) => {
        thumbnail.classList.toggle("active", thumbnailIndex === galleryCurrentIndex);
    });

    updateVisibleThumbnails(galleryCurrentIndex);
}

/* =========================================================
   JANELA DE 4 MINIATURAS
========================================================= */

const VISIBLE_THUMBS = 4;

function updateVisibleThumbnails(activeIndex) {
    const total = galleryThumbnails.length;
    if (total <= VISIBLE_THUMBS) {
        galleryThumbnails.forEach((thumb) => thumb.classList.remove("thumb-hidden"));
        return;
    }

    let start = activeIndex - 1;
    if (start < 0) start = 0;
    if (start + VISIBLE_THUMBS > total) start = total - VISIBLE_THUMBS;

    const end = start + VISIBLE_THUMBS;

    galleryThumbnails.forEach((thumb, index) => {
        if (index >= start && index < end) {
            thumb.classList.remove("thumb-hidden");
        } else {
            thumb.classList.add("thumb-hidden");
        }
    });
}

/* =========================================================
   MINIATURAS
========================================================= */

galleryThumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", () => {
        showGalleryImage(index);
    });
});


/* =========================================================
   SETAS RÁPIDAS NA FOTO PRINCIPAL
========================================================= */

const galleryInlinePrev = document.getElementById("gallery-inline-prev");
const galleryInlineNext = document.getElementById("gallery-inline-next");

if (galleryInlinePrev) {
    galleryInlinePrev.addEventListener("click", (event) => {
        event.stopPropagation();
        showGalleryImage(galleryCurrentIndex - 1);
    });
}

if (galleryInlineNext) {
    galleryInlineNext.addEventListener("click", (event) => {
        event.stopPropagation();
        showGalleryImage(galleryCurrentIndex + 1);
    });
}


/* =========================================================
   ABRIR GALERIA
========================================================= */

if (galleryMainButton && galleryModal) {
    galleryMainButton.addEventListener("click", (event) => {
        // Se clicou diretamente no player de vídeo, deixa o usuário dar play sem abrir o modal
        if (event.target.tagName === "VIDEO") return;

        if (galleryMainVideo) galleryMainVideo.pause();

        galleryModal.classList.add("open");
        galleryModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        showGalleryImage(galleryCurrentIndex);
    });
}


/* =========================================================
   FECHAR GALERIA E NAVEGAÇÃO DO MODAL
========================================================= */

function closeGallery() {
    if (!galleryModal) return;

    if (galleryModalVideo) {
        galleryModalVideo.pause();
        galleryModalVideo.src = "";
    }

    galleryModal.classList.remove("open");
    galleryModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

if (galleryModalClose) {
    galleryModalClose.addEventListener("click", closeGallery);
}

if (galleryModal) {
    const galleryBackdrop = galleryModal.querySelector(".gallery-modal-backdrop");
    if (galleryBackdrop) {
        galleryBackdrop.addEventListener("click", closeGallery);
    }
}

if (galleryModalPrev) {
    galleryModalPrev.addEventListener("click", () => {
        showGalleryImage(galleryCurrentIndex - 1);
    });
}

if (galleryModalNext) {
    galleryModalNext.addEventListener("click", () => {
        showGalleryImage(galleryCurrentIndex + 1);
    });
}


/* =========================================================
   TECLADO
========================================================= */

document.addEventListener("keydown", (event) => {
    if (!galleryModal || !galleryModal.classList.contains("open")) return;

    if (event.key === "Escape") closeGallery();
    if (event.key === "ArrowLeft") showGalleryImage(galleryCurrentIndex - 1);
    if (event.key === "ArrowRight") showGalleryImage(galleryCurrentIndex + 1);
});


/* =========================================================
   ESTADO INICIAL
========================================================= */

if (galleryTotalImages > 0) {
    showGalleryImage(0);
}


/* =====================================================
   MURAL DE RECADOS
===================================================== */

const WALL_API_URL =
    "https://script.google.com/macros/s/AKfycbzaucEJoedUM4p8IF9kqF8Mwa3vMV15CNIn-b-sj5qRlHZfo8fxyigLKTVRO1iNWGb0/exec";


/* =====================================================
   ELEMENTOS
===================================================== */

const openWallButton =
    document.getElementById("open-wall-button");

const wallModal =
    document.getElementById("wall-modal");

const wallClose =
    document.getElementById("wall-close");

const wallMessages =
    document.getElementById("wall-messages");

const wallBackdrop =
    wallModal?.querySelector(".wall-modal-backdrop");


/* =====================================================
   VERIFICAÇÃO
===================================================== */

console.log("Mural:", {
    openWallButton,
    wallModal,
    wallClose,
    wallMessages,
    wallBackdrop
});


/* =====================================================
   ABRIR MURAL
===================================================== */

if (openWallButton && wallModal && wallMessages) {

    openWallButton.addEventListener("click", () => {

        console.log("Mural aberto");

        wallModal.classList.add("open");

        wallModal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow = "hidden";

        loadWallMessages();

    });

}


/* =====================================================
   FECHAR MURAL
===================================================== */

function closeWall() {

    if (!wallModal) {
        return;
    }

    wallModal.classList.remove("open");

    wallModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow = "";

}

if (wallClose) {
    wallClose.addEventListener("click", closeWall);
}

if (wallBackdrop) {
    wallBackdrop.addEventListener("click", closeWall);
}


/* =====================================================
   TECLADO
===================================================== */

document.addEventListener(
    "keydown",
    (event) => {
        if (
            event.key === "Escape" &&
            wallModal &&
            wallModal.classList.contains("open")
        ) {
            closeWall();
        }
    }
);


/* =====================================================
   CARREGAR RECADOS
===================================================== */

async function loadWallMessages() {

    if (!wallMessages) {
        return;
    }

    wallMessages.innerHTML = `
        <div class="wall-loading">
            Carregando recados...
        </div>
    `;

    try {

        console.log("Consultando mural...");

        const response = await fetch(WALL_API_URL);

        console.log("Status da API:", response.status);

        if (!response.ok) {
            throw new Error("Erro ao consultar os recados.");
        }

        const data = await response.json();

        console.log("Resposta do mural:", data);

        if (
            !data.success ||
            !Array.isArray(data.messages)
        ) {
            throw new Error("Resposta inválida da API.");
        }

        renderWallMessages(data.messages);

    } catch (error) {

        console.error("Erro no mural:", error);

        wallMessages.innerHTML = `
            <div class="wall-error">
                Não foi possível carregar os
                recados no momento.
            </div>
        `;

    }

}


/* =====================================================
   RENDERIZAR RECADOS
===================================================== */

function renderWallMessages(messages) {

    if (!wallMessages) {
        return;
    }

    if (
        !Array.isArray(messages) ||
        messages.length === 0
    ) {
        wallMessages.innerHTML = `
            <div class="wall-empty">
                Ainda não temos recados por aqui.
                <br>
                Seja o primeiro a deixar uma
                mensagem para os noivos. 💛
            </div>
        `;
        return;
    }

    wallMessages.innerHTML =
        messages
            .map((message) => {

                const name = escapeHtml(message.name || "");
                const text = escapeHtml(message.message || "");

                return `
                    <article class="wall-card">
                        <h3 class="wall-card-name">
                            ${name}
                        </h3>
                        <p class="wall-card-message">
                            ${text}
                        </p>
                    </article>
                `;

            })
            .join("");

}


/* =====================================================
   SEGURANÇA
===================================================== */

function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = String(value);
    return div.innerHTML;
}


/* =====================================================
   MODAL DO PIX
===================================================== */

const openPixButton = document.getElementById("open-pix-button");
const pixModal = document.getElementById("pix-modal");
const pixClose = document.getElementById("pix-close");
const pixBackdrop = document.getElementById("pix-backdrop");
const pixCodeInput = document.getElementById("pix-code-input");
const pixCopyButton = document.getElementById("pix-copy-button");
const pixCopyFeedback = document.getElementById("pix-copy-feedback");

if (openPixButton && pixModal) {
    openPixButton.addEventListener("click", () => {
        pixModal.classList.add("open");
        pixModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    });
}

function closePixModal() {
    if (!pixModal) return;
    pixModal.classList.remove("open");
    pixModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (pixCopyFeedback) pixCopyFeedback.textContent = "";
    if (pixCopyButton) {
        pixCopyButton.textContent = "Copiar";
        pixCopyButton.classList.remove("copied");
    }
}

if (pixClose) pixClose.addEventListener("click", closePixModal);
if (pixBackdrop) pixBackdrop.addEventListener("click", closePixModal);

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        pixModal &&
        pixModal.classList.contains("open")
    ) {
        closePixModal();
    }
});

if (pixCopyButton && pixCodeInput) {
    pixCopyButton.addEventListener("click", async () => {
        const pixCode = pixCodeInput.value;

        try {
            await navigator.clipboard.writeText(pixCode);
        } catch {
            pixCodeInput.select();
            pixCodeInput.setSelectionRange(0, 99999);
            document.execCommand("copy");
        }

        pixCopyButton.textContent = "Copiado!";
        pixCopyButton.classList.add("copied");
        if (pixCopyFeedback) {
            pixCopyFeedback.textContent = "Código Pix copiado com sucesso!";
        }

        setTimeout(() => {
            pixCopyButton.textContent = "Copiar";
            pixCopyButton.classList.remove("copied");
            if (pixCopyFeedback) pixCopyFeedback.textContent = "";
        }, 2500);
    });
}


/* =====================================================
   MODAL DE CONFIRMAÇÃO DE PRESENÇA
===================================================== */

const openRsvpButton = document.getElementById("open-rsvp-button");
const rsvpModal = document.getElementById("rsvp-modal");
const rsvpClose = document.getElementById("rsvp-close");
const rsvpBackdrop = document.getElementById("rsvp-backdrop");

if (openRsvpButton && rsvpModal) {
    openRsvpButton.addEventListener("click", () => {
        rsvpModal.classList.add("open");
        rsvpModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    });
}

function closeRsvpModal() {
    if (!rsvpModal) return;
    rsvpModal.classList.remove("open");
    rsvpModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

if (rsvpClose) rsvpClose.addEventListener("click", closeRsvpModal);
if (rsvpBackdrop) rsvpBackdrop.addEventListener("click", closeRsvpModal);

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        rsvpModal &&
        rsvpModal.classList.contains("open")
    ) {
        closeRsvpModal();
    }
});


/* =====================================================
   MODAL DE DEIXAR MENSAGEM
===================================================== */

const openMessageButton = document.getElementById("open-message-button");
const messageModal = document.getElementById("message-modal");
const messageClose = document.getElementById("message-close");
const messageBackdrop = document.getElementById("message-backdrop");
const messageForm = document.getElementById("message-form");
const messageSubmitButton = document.getElementById("message-submit-button");
const messageFeedback = document.getElementById("message-feedback");
const guestNameInput = document.getElementById("guest-name");
const guestMessageInput = document.getElementById("guest-message");

if (openMessageButton && messageModal) {
    openMessageButton.addEventListener("click", () => {
        messageModal.classList.add("open");
        messageModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    });
}

function closeMessageModal() {
    if (!messageModal) return;
    messageModal.classList.remove("open");
    messageModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (messageFeedback) {
        messageFeedback.textContent = "";
        messageFeedback.classList.remove("error");
    }
}

if (messageClose) messageClose.addEventListener("click", closeMessageModal);
if (messageBackdrop) messageBackdrop.addEventListener("click", closeMessageModal);

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        messageModal &&
        messageModal.classList.contains("open")
    ) {
        closeMessageModal();
    }
});

if (messageForm) {
    messageForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = guestNameInput.value.trim();
        const message = guestMessageInput.value.trim();

        if (!name || !message) {
            messageFeedback.textContent = "Por favor, preencha seu nome e sua mensagem.";
            messageFeedback.classList.add("error");
            return;
        }

        messageSubmitButton.disabled = true;
        messageSubmitButton.textContent = "Enviando...";
        messageFeedback.textContent = "";
        messageFeedback.classList.remove("error");

        try {
            const response = await fetch(WALL_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify({ name, message })
            });

            if (!response.ok) {
                throw new Error("Falha ao enviar.");
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || "Erro ao salvar recado.");
            }

            messageForm.reset();
            messageFeedback.textContent = "Mensagem enviada com carinho! ♡";

            // Após 1.2s fecha o formulário e já abre o Mural atualizado
            setTimeout(() => {
                closeMessageModal();
                if (wallModal && wallMessages) {
                    wallModal.classList.add("open");
                    wallModal.setAttribute("aria-hidden", "false");
                    document.body.style.overflow = "hidden";
                    loadWallMessages();
                }
            }, 1200);

        } catch (error) {
            console.error("Erro ao enviar mensagem:", error);
            messageFeedback.textContent = "Não foi possível enviar agora. Tente novamente.";
            messageFeedback.classList.add("error");
        } finally {
            messageSubmitButton.disabled = false;
            messageSubmitButton.textContent = "Enviar mensagem";
        }
    });
}


/* =========================================================
   ABAIXAR A MÚSICA QUANDO O VÍDEO COMEÇAR
========================================================= */

const MUSIC_NORMAL_VOLUME = 0.4; // Mesmo volume normal do seu toggleMusic
const MUSIC_LOW_VOLUME = 0.08;   // Volume bem baixinho durante o vídeo (8%)

let volumeFadeInterval = null;

function fadeMusicVolume(targetVolume) {
    if (!weddingMusic) return;

    clearInterval(volumeFadeInterval);

    volumeFadeInterval = setInterval(() => {
        const current = weddingMusic.volume;
        const step = 0.02;

        if (Math.abs(current - targetVolume) <= step) {
            weddingMusic.volume = targetVolume;
            clearInterval(volumeFadeInterval);
            return;
        }

        weddingMusic.volume =
            current > targetVolume
                ? Math.max(targetVolume, current - step)
                : Math.min(targetVolume, current + step);
    }, 30);
}

function attachVideoMusicDucking(videoElement) {
    if (!videoElement) return;

    videoElement.addEventListener("play", () => {
        if (musicPlaying) {
            fadeMusicVolume(MUSIC_LOW_VOLUME);
        }
    });

    videoElement.addEventListener("pause", () => {
        if (musicPlaying) {
            fadeMusicVolume(MUSIC_NORMAL_VOLUME);
        }
    });

    videoElement.addEventListener("ended", () => {
        if (musicPlaying) {
            fadeMusicVolume(MUSIC_NORMAL_VOLUME);
        }
    });
}

attachVideoMusicDucking(galleryMainVideo);
attachVideoMusicDucking(galleryModalVideo);
