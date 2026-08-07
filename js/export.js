/**
 * Exportación del CV.
 *
 *  - PDF: usa el diálogo de impresión del navegador. Es a propósito: genera
 *    texto vectorial y seleccionable, que es lo que necesitan los filtros ATS
 *    para leer el CV. Una imagen incrustada en un PDF no la leen.
 *  - PNG: rasteriza el CV con html2canvas a 3x, útil para LinkedIn o WhatsApp.
 */
(function () {
    'use strict';

    var CV_SELECTOR = '#cv-content';
    var FILE_BASE = 'CV-Leonardo-Espinoza-Mares';
    var SCALE = 3;

    // Ancho de referencia para que html2canvas evalúe las media queries con el
    // layout de escritorio, y el PNG salga en A4 aunque exportes desde el móvil.
    var DESKTOP_WIDTH = 1200;

    var toastTimer = null;

    function toast(message, kind) {
        var el = document.getElementById('toast');
        if (!el) return;

        el.textContent = message;
        el.className = 'toast toast--' + (kind || 'info') + ' is-visible';

        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            el.className = 'toast';
        }, 3200);
    }

    function setBusy(button, busy) {
        button.disabled = busy;
        button.classList.toggle('is-busy', busy);
    }

    function exportToPDF() {
        window.print();
    }

    function downloadCanvas(canvas) {
        return new Promise(function (resolve, reject) {
            canvas.toBlob(function (blob) {
                if (!blob) {
                    reject(new Error('El navegador no pudo generar la imagen'));
                    return;
                }

                var url = URL.createObjectURL(blob);
                var link = document.createElement('a');
                link.href = url;
                link.download = FILE_BASE + '.png';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // Dar tiempo al navegador a iniciar la descarga antes de liberar
                setTimeout(function () {
                    URL.revokeObjectURL(url);
                }, 1000);
                resolve();
            }, 'image/png');
        });
    }

    function exportToPNG(button) {
        if (typeof html2canvas === 'undefined') {
            toast('No se pudo cargar html2canvas. Revisa js/vendor/', 'error');
            return Promise.resolve();
        }

        var node = document.querySelector(CV_SELECTOR);
        if (!node) {
            toast('No se encontró el contenido del CV', 'error');
            return Promise.resolve();
        }

        setBusy(button, true);
        toast('Generando imagen…');

        // Sin esto los iconos y la tipografía pueden salir con la fuente de
        // respaldo, porque html2canvas dibuja lo que hay cargado en ese momento.
        var fontsReady = document.fonts && document.fonts.ready
            ? document.fonts.ready
            : Promise.resolve();

        return fontsReady
            .then(function () {
                return html2canvas(node, {
                    scale: SCALE,
                    backgroundColor: '#ffffff',
                    useCORS: true,
                    logging: false,
                    scrollX: 0,
                    scrollY: 0,
                    windowWidth: DESKTOP_WIDTH,
                    windowHeight: DESKTOP_WIDTH,
                    onclone: function (clonedDoc) {
                        // Fuerza el layout A4 y arregla lo que html2canvas no
                        // sabe pintar (ver .png-export en styles.css).
                        clonedDoc.documentElement.classList.add('png-export');
                    }
                });
            })
            .then(downloadCanvas)
            .then(function () {
                toast('PNG descargado', 'success');
            })
            .catch(function (error) {
                console.error(error);
                toast('No se pudo generar el PNG: ' + error.message, 'error');
            })
            .then(function () {
                setBusy(button, false);
            });
    }

    document.addEventListener('DOMContentLoaded', function () {
        var pdfBtn = document.getElementById('exportPdfBtn');
        var pngBtn = document.getElementById('exportPngBtn');

        if (pdfBtn) {
            pdfBtn.addEventListener('click', function () {
                exportToPDF();
            });
        }

        if (pngBtn) {
            pngBtn.addEventListener('click', function () {
                exportToPNG(pngBtn);
            });
        }

        // Ctrl/Cmd + P ya lo maneja el navegador; solo añadimos el atajo del PNG.
        document.addEventListener('keydown', function (event) {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'i') {
                event.preventDefault();
                if (pngBtn) exportToPNG(pngBtn);
            }
        });
    });
})();
