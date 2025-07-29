#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

/**
 * Script para gerar release notes ricas baseadas nos changesets
 * Preserva TODO o conteúdo markdown original dos changesets
 */

function getChangesetFiles() {
  const changesetDir = path.join(process.cwd(), '.changeset');
  const files = fs.readdirSync(changesetDir);
  
  return files
    .filter(file => file.endsWith('.md') && file !== 'README.md')
    .map(file => path.join(changesetDir, file));
}

function parseChangeset(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  
  // Encontrar onde termina o frontmatter
  let frontmatterEnd = -1;
  let inFrontmatter = false;
  
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      if (!inFrontmatter) {
        inFrontmatter = true;
      } else {
        frontmatterEnd = i;
        break;
      }
    }
  }
  
  // Extrair frontmatter (packages e versioning)
  const frontmatter = lines.slice(1, frontmatterEnd).join('\n');
  
  // Extrair conteúdo markdown (a parte rica!)
  const markdownContent = lines.slice(frontmatterEnd + 1).join('\n').trim();
  
  return {
    frontmatter,
    content: markdownContent,
    packages: extractPackagesFromFrontmatter(frontmatter),
    fileName: path.basename(filePath)
  };
}

function extractPackagesFromFrontmatter(frontmatter) {
  const packages = [];
  const lines = frontmatter.split('\n');
  
  for (const line of lines) {
    const match = line.match(/^"([^"]+)":\s*(\w+)/);
    if (match) {
      packages.push({
        name: match[1],
        type: match[2] // major, minor, patch
      });
    }
  }
  
  return packages;
}

function generateReleaseNotes() {
  const changesetFiles = getChangesetFiles();
  
  if (changesetFiles.length === 0) {
    console.log('No changesets found');
    return null;
  }
  
  const changesets = changesetFiles.map(parseChangeset);
  
  // Agrupar por tipo de mudança
  const majorChanges = changesets.filter(cs => 
    cs.packages.some(pkg => pkg.type === 'major')
  );
  const minorChanges = changesets.filter(cs => 
    cs.packages.some(pkg => pkg.type === 'minor') && 
    !cs.packages.some(pkg => pkg.type === 'major')
  );
  const patchChanges = changesets.filter(cs => 
    cs.packages.every(pkg => pkg.type === 'patch')
  );
  
  let releaseNotes = '# 🚀 Release Notes\n\n';
  
  // MAJOR CHANGES (Breaking)
  if (majorChanges.length > 0) {
    releaseNotes += '## 🚨 Breaking Changes\n\n';
    for (const changeset of majorChanges) {
      releaseNotes += `### 📦 ${changeset.packages.map(p => p.name).join(', ')}\n\n`;
      releaseNotes += changeset.content + '\n\n';
      releaseNotes += '---\n\n';
    }
  }
  
  // MINOR CHANGES (Features)  
  if (minorChanges.length > 0) {
    releaseNotes += '## ✨ New Features\n\n';
    for (const changeset of minorChanges) {
      releaseNotes += `### 📦 ${changeset.packages.map(p => p.name).join(', ')}\n\n`;
      releaseNotes += changeset.content + '\n\n';
      releaseNotes += '---\n\n';
    }
  }
  
  // PATCH CHANGES (Fixes)
  if (patchChanges.length > 0) {
    releaseNotes += '## 🐛 Bug Fixes & Improvements\n\n';
    for (const changeset of patchChanges) {
      releaseNotes += `### 📦 ${changeset.packages.map(p => p.name).join(', ')}\n\n`;
      releaseNotes += changeset.content + '\n\n';
      releaseNotes += '---\n\n';
    }
  }
  
  // Footer
  releaseNotes += '\n---\n\n';
  releaseNotes += '**Package**: @vntrx/spectra-render-factories\n';
  releaseNotes += '**Full Changelog**: https://github.com/vntrx/spectra-render/compare/...HEAD\n';
  releaseNotes += `**Release Date**: ${new Date().toISOString().split('T')[0]}\n`;
  
  return releaseNotes;
}

function main() {
  const releaseNotes = generateReleaseNotes();
  
  if (!releaseNotes) {
    process.exit(0);
  }
  
  // Salvar em arquivo para o GitHub Action usar
  fs.writeFileSync('RELEASE_NOTES.md', releaseNotes);
  
  console.log('✅ Release notes generated successfully!');
  console.log('\n' + releaseNotes);
}

if (require.main === module) {
  main();
}

module.exports = { generateReleaseNotes, parseChangeset }; 