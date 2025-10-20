name "Rieus_Logos"
author "Rieus"
version "1.0.0"
description "Sponsor Logos By Rieus"
fx_version "cerulean"
games { 'gta5' }
lua54 'yes'


files {
    'Files/Ui/rieus_SL.html',
    'Files/Ui/Css/Reset.css',
    'Files/Ui/Css/rieus_SL.css',
    'Files/Ui/Js/rieus_SL.js',
    'Files/Ui/fonts/DegulandPlayful.otf',
    'Logo/Logo.png',
    'Logo/logo1.png',
    'Logo/logo2.png',
    'Logo/logo3.png'
}

escrow_ignore {
    'Files/*',
    'Logo/*',
    'fxmanifest.lua'
}


ui_page {
    'Files/Ui/rieus_SL.html'
}

