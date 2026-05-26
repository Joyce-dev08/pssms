const fs = require('fs');
const path = require('path');

const pagesDir = 'c:/Users/Joyce/Documents/Parking_Management_System (PSSMS)/Ineza_Divine_Joyce_National_Practical_Exam_2025/frontend-project/src/pages';
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
    let filePath = path.join(pagesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Replace backgrounds
    content = content.replace(/bg-white/g, 'bg-blue-900/10');
    content = content.replace(/bg-gray-50\/50/g, 'bg-blue-900/30');
    content = content.replace(/bg-gray-50\/80/g, 'bg-blue-900/40');
    content = content.replace(/bg-gray-50/g, 'bg-blue-900/20');
    content = content.replace(/hover:bg-gray-50\/80/g, 'hover:bg-blue-800/30');
    content = content.replace(/hover:bg-gray-50/g, 'hover:bg-blue-800/30');
    content = content.replace(/divide-gray-50/g, 'divide-blue-500/10');
    content = content.replace(/bg-gray-100/g, 'bg-blue-800/30');
    content = content.replace(/bg-slate-50/g, 'bg-blue-900/20');
    
    // Replace texts
    content = content.replace(/text-gray-500/g, 'text-blue-400');
    content = content.replace(/text-gray-400/g, 'text-blue-300');
    content = content.replace(/text-gray-300/g, 'text-blue-200');
    content = content.replace(/text-slate-400/g, 'text-blue-300');
    content = content.replace(/text-slate-500/g, 'text-blue-400');
    content = content.replace(/text-dark/g, 'text-white');
    content = content.replace(/text-gray-600/g, 'text-blue-100');
    content = content.replace(/text-gray-200/g, 'text-blue-500/50');
    content = content.replace(/text-gray-700/g, 'text-white');
    content = content.replace(/text-emerald-600/g, 'text-blue-300');
    content = content.replace(/text-amber-600/g, 'text-blue-200');

    // Replace borders
    content = content.replace(/border-gray-100/g, 'border-blue-500/20');
    content = content.replace(/border-gray-50/g, 'border-blue-500/10');
    content = content.replace(/border-white\/10/g, 'border-blue-500/30');

    // Emerald/Amber replacements to strictly Blue
    content = content.replace(/bg-emerald-50/g, 'bg-blue-500/20');
    content = content.replace(/bg-emerald-100/g, 'bg-blue-500/30');
    content = content.replace(/bg-amber-50/g, 'bg-blue-500/20');
    content = content.replace(/bg-amber-100/g, 'bg-blue-500/30');
    
    fs.writeFileSync(filePath, content);
});
console.log('Successfully replaced white/grey with monochromatic blue!');
