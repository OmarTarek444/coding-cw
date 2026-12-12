const releaseDate = new Date('2026-12-18T00:00:00+02:00');

const getCountdown = (req, res) => {
    let msLeft = releaseDate - new Date();
    if (msLeft < 0) {
        msLeft = 0;
    }

    const totalSeconds = Math.floor(msLeft / 1000);
    const days = Math.floor(totalSeconds / (24 * 60 * 60));
    const hours = Math.floor(totalSeconds / (60 * 60)) % 24;
    const minutes = Math.floor(totalSeconds / 60) % 60;
    const seconds = totalSeconds % 60;

    res.status(200).json({
        movie: 'Avengers: Doomsday',
        release_date: '2026-12-18',
        days: days,
        hours: hours,
        minutes: minutes,
        seconds: seconds,
        released: msLeft === 0
    });
};

module.exports = { getCountdown };