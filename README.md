# Rieus Logos

A simple FiveM resource that displays sponsor logos on your server.

## What it does

This script shows sponsor logos on your FiveM server. It's a clean and simple way to display logos from your sponsors or partners.

## Installation

1. Download the resource
2. Place it in your server's `resources` folder
3. Add `ensure rieus_logos` to your `server.cfg`
4. Restart your server

## Features

- Clean logo display
- Multiple sponsor logos supported
- Easy to customize
- No server or client scripts needed

## Current Logos

The resource currently displays these logos:
- `logo1.png`
- `logo2.png` 
- `logo3.png`

## How to Add More Logos

### Step 1: Add Logo Files
1. Add your new logo files to the `Logo/` folder
2. Update the `fxmanifest.lua` file to include your new logo files in the `files` section

### Step 2: Update HTML
In `Files/Ui/rieus_SL.html`, add a new sponsor item inside the `#sponsors-logos` div:

```html
<div class="sponsor-item">
    <img id="rieus_SL-logo4" src="../../../Logo/logo4.png" alt="logo4">
    <div class="sponsor-name">logo4</div>
</div>
```

### Step 3: Update CSS
In `Files/Ui/Css/rieus_SL.css`, add your new logo ID to the CSS selector:

```css
#rieus_SL-logo1,
#rieus_SL-logo2,
#rieus_SL-logo3,
#rieus_SL-logo4 {
    max-width: 45px;
    max-height: 45px;
    width: auto;
    height: auto;
    transition: opacity 0.5s ease-in-out;
}
```

### Step 4: Update fxmanifest.lua
Add your new logo file to the `files` section:

```lua
files {
    'Files/Ui/rieus_SL.html',
    'Files/Ui/Css/Reset.css',
    'Files/Ui/Css/rieus_SL.css',
    'Files/Ui/Js/rieus_SL.js',
    'Files/Ui/fonts/DegulandPlayful.otf',
    'Logo/logo1.png',
    'Logo/logo2.png',
    'Logo/logo3.png',
    'Logo/logo4.png'  -- Add your new logo here
}
```

## Support

Created by Rieus - Simple and effective logo display for your FiveM server.

Join Our Discord For Any Help : https://discord.gg/qqAWcq6a8r
