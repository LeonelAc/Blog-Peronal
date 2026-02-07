 // JavaScript para manejar la visualización de los detalles de los pasatiempos
        document.addEventListener('DOMContentLoaded', function() {
            const hobbyLinks = document.querySelectorAll('.hobby-link');
            const hobbyDetails = document.querySelectorAll('.hobby-detail');
            
            // Ocultar todos los detalles excepto el que está activo por defecto
            hobbyDetails.forEach(detail => {
                if (!detail.classList.contains('active')) {
                    detail.style.display = 'none';
                }
            });
            
            // Agregar evento a cada enlace de pasatiempo
            hobbyLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // Obtener el ID del destino del enlace
                    const targetId = this.getAttribute('href').substring(1);
                    
                    // Ocultar todos los detalles
                    hobbyDetails.forEach(detail => {
                        detail.style.display = 'none';
                        detail.classList.remove('active');
                    });
                    
                    // Mostrar el detalle correspondiente
                    const targetDetail = document.getElementById(targetId);
                    if (targetDetail) {
                        targetDetail.style.display = 'block';
                        setTimeout(() => {
                            targetDetail.classList.add('active');
                        }, 10);
                        
                        // Desplazar suavemente hacia el detalle
                        targetDetail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                });
            });
            
            // Si hay un hash en la URL al cargar, activar ese pasatiempo
            if (window.location.hash) {
                const hash = window.location.hash.substring(1);
                const targetDetail = document.getElementById(hash);
                if (targetDetail) {
                    hobbyDetails.forEach(detail => {
                        detail.style.display = 'none';
                        detail.classList.remove('active');
                    });
                    targetDetail.style.display = 'block';
                    setTimeout(() => {
                        targetDetail.classList.add('active');
                    }, 10);
                }
            }
        });