document.addEventListener('DOMContentLoaded', function() {
    const eventsData = {
        1: {
            round: 'ЭТАП 01',
            title: 'Чемпионат МотоРоссия Этап 01',
            date: '12-14 июня 2026',
            city: 'Москва, Россия',
            trackName: 'Moscow Raceway',
            trackLength: '3 955 м',
            turns: '15 поворотов',
            longestStraight: '873 метров',
            description: 'Moscow Raceway — одна из самых современных трасс России. Расположена в живописном месте. Трасса отличается сложной конфигурацией с перепадами высот и техничными связками поворотов. В 2026 году трасса прошла реновацию покрытия и получила новые зоны безопасности. Гонка на Moscow Raceway всегда привлекает множество зрителей благодаря удобной инфраструктуре и отличной видимости с трибун.'
        },
        2: {
            round: 'ЭТАП 02',
            title: 'Чемпионат МотоРоссия Этап 02',
            date: '25-28 июня 2026',
            city: 'Санк - Петербург, Россия',
            trackName: 'Игора Драйв',
            trackLength: '5.183 м',
            turns: '20 поворотов',
            longestStraight: '800 метров',
            description: 'Игора Драйв — современный автодром, расположенный в живописном лесном массиве Ленинградской области. Трасса известна своей сложной конфигурацией с техничными поворотами и значительными перепадами высот. В 2026 году трасса модернизирована: установлены новые системы безопасности, расширены зоны вылета и улучшено покрытие. Гонка в августе традиционно привлекает большое количество болельщиков из Санкт-Петербурга и других регионов.'
        },
        3: {
            round: 'ЭТАП 03',
            title: 'Чемпионат МотоРоссия Этап 03',
            date: '10-12 июля 2026',
            city: 'Москва, Россия',
            trackName: 'Moscow Raceway',
            trackLength: '3 955 м',
            turns: '15 поворотов',
            longestStraight: '873 метров',
            description: 'Moscow Raceway — одна из самых современных трасс России. Расположена в живописном месте. Трасса отличается сложной конфигурацией с перепадами высот и техничными связками поворотов. В 2026 году трасса прошла реновацию покрытия и получила новые зоны безопасности. Гонка на Moscow Raceway всегда привлекает множество зрителей благодаря удобной инфраструктуре и отличной видимости с трибун.'
        },
        4: {
            round: 'ЭТАП 04',
            title: 'Чемпионат МотоРоссия Этап 04',
            date: '23-26 июля 2026',
            city: 'Санк - Петербург, Россия',
            trackName: 'Игора Драйв',
            trackLength: '5.183 м',
            turns: '20 поворотов',
            longestStraight: '800 метров',
            description: 'Игора Драйв — современный автодром, расположенный в живописном лесном массиве Ленинградской области. Трасса известна своей сложной конфигурацией с техничными поворотами и значительными перепадами высот. В 2026 году трасса модернизирована: установлены новые системы безопасности, расширены зоны вылета и улучшено покрытие. Гонка в августе традиционно привлекает большое количество болельщиков из Санкт-Петербурга и других регионов.'
        },
        5: {
            round: 'ЭТАП 05 • ФИНАЛ',
            title: 'Чемпионат МотоРоссия Этап 05 • Финал',
            date: '7-9 августа 2026',
            city: 'Москва, Россия',
            trackName: 'Moscow Raceway',
            trackLength: '3 955 м',
            turns: '15 поворот',
            longestStraight: '873 метров',
            description: 'Moscow Raceway — одна из самых современных трасс России. Расположена в живописном месте. Трасса отличается сложной конфигурацией с перепадами высот и техничными связками поворотов. В 2026 году трасса прошла реновацию покрытия и получила новые зоны безопасности. Гонка на Moscow Raceway всегда привлекает множество зрителей благодаря удобной инфраструктуре и отличной видимости с трибун.'
        }
    };

    const eventCards = document.querySelectorAll('.event-card');
    const eventModal = document.getElementById('eventModal');
    const closeModalBtn = document.querySelector('.event-close-modal');

    if (!eventModal) {
        console.error('Модальное окно не найдено!');
        return;
    }

    function openEventModal(eventId) {
        const event = eventsData[eventId];
        if (!event) {
            console.error('Событие не найдено:', eventId);
            return;
        }

        const modalRound = document.getElementById('modalRound');
        const modalTitle = document.getElementById('modalTitle');
        const modalDate = document.getElementById('modalDate');
        const modalCity = document.getElementById('modalCity');
        const modalTrackInfo = document.getElementById('modalTrackInfo');
        const modalDescription = document.getElementById('modalDescription');

        if (modalRound) modalRound.textContent = event.round;
        if (modalTitle) modalTitle.textContent = event.title;
        if (modalDate) modalDate.textContent = event.date;
        if (modalCity) modalCity.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${event.city}`;

        if (modalTrackInfo) {
            modalTrackInfo.innerHTML = `
                <div class="event-track-stat">
                    <i class="fas fa-road"></i>
                    <span class="stat-label">Длина трассы</span>
                    <span class="stat-value">${event.trackLength}</span>
                </div>
                <div class="event-track-stat">
                    <i class="fas fa-share-alt"></i>
                    <span class="stat-label">Количество поворотов</span>
                    <span class="stat-value">${event.turns}</span>
                </div>
                <div class="event-track-stat">
                    <i class="fas fa-arrow-right"></i>
                    <span class="stat-label">Самая длинная прямая</span>
                    <span class="stat-value">${event.longestStraight}</span>
                </div>
            `;
        }

        if (modalDescription) {
            modalDescription.innerHTML = `
                <h3><i class="fas fa-info-circle"></i> О трассе</h3>
                <p>${event.description}</p>
            `;
        }

        eventModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeEventModal() {
        eventModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (eventCards.length > 0) {
        eventCards.forEach(card => {
            card.addEventListener('click', function(e) {
                const eventId = this.dataset.event;
                console.log('Клик по карточке, eventId:', eventId);
                openEventModal(eventId);
            });
        });
    } else {
        console.error('Карточки событий не найдены!');
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeEventModal);
    }

    if (eventModal) {
        eventModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeEventModal();
            }
        });
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && eventModal.classList.contains('active')) {
            closeEventModal();
        }
    });
});