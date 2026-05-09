async function updateStats() {
    // Update Minecraft Players
    try {
        const mcRes = await fetch('https://api.mcsrvstat.us/2/main.nusav.id');
        const mcData = await mcRes.json();
        document.getElementById('player-count').innerText = mcData.players.online || 0;
    } catch (e) { console.log("Gagal load data FiveM"); }

    // Update Discord Online Members
    // Ganti 'ID_SERVER_MU' dengan ID asli dari Discord Widget
    try {
    const dsRes = await fetch('https://discord.com/api/guilds/963143473173758012/widget.json');        const dsData = await dsRes.json();
        document.getElementById('discord-count').innerText = dsData.presence_count || 0;
    } catch (e) { console.log("Gagal load data Discord"); }
}

// Jalankan saat halaman dibuka
updateStats();

// Update otomatis setiap 1 menit (60000 ms)
setInterval(updateStats, 60000);