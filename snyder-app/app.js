// CMS 2 Lab 7 starter: change these to match your Week 4 plugin.
const POST_TYPE = 'menu_item';
const TAXONOMY = 'menu_category';
const API = '/wp-json/wp/v2/';

let currentSearch = '';
 
// Turn rendered HTML (like "Caf&#233; Mocha") into plain text, safely.
// DOMParser never runs scripts, and we only ever use .textContent.
function toText( html ) {
	return new DOMParser().parseFromString( html, 'text/html' ).body.textContent || '';
}
 
async function getJSON( path ) {
	const res = await fetch( API + path );
	if ( ! res.ok ) {
		throw new Error( 'Request failed: ' + res.status + ' ' + path );
	}
	return res.json();
}
 
function renderItems( items ) {
	const list = document.querySelector( '#menu' );
	list.replaceChildren(); // clear old cards
 
	if ( items.length === 0 ) {
		const empty = document.createElement( 'p' );
		empty.textContent = 'Nothing here yet.';
		list.append( empty );
		return;
	}
 
	for ( const item of items ) {
		const card = document.createElement( 'article' );
		card.className = 'card';
 
		const media = item._embedded && item._embedded[ 'wp:featuredmedia' ];
		if ( media && media[ 0 ] && media[ 0 ].source_url ) {
			const img = document.createElement( 'img' );
			img.src = media[ 0 ].source_url;
			img.alt = media[ 0 ].alt_text || '';
			card.append( img );
		}
 
		const title = document.createElement( 'h3' );
		title.textContent = toText( item.title.rendered );
		card.append( title );
 
		if ( item.meta && item.meta.price ) {
			const price = document.createElement( 'p' );
			price.className = 'price';
			price.textContent = item.meta.price;
			card.append( price );
		}

        if ( item.meta && item.meta.dietary ) {
            const dietary = document.createElement( 'p' );
            dietary.className = 'dietary';
            dietary.textContent = 'Dietary: ' + item.meta.dietary;
            card.append( dietary );
        }
 
		const link = document.createElement( 'a' );
		link.href = item.link;
		link.textContent = 'View details';
		card.append( link );
 
		list.append( card );
	}
}

async function loadItems( termId ) {
    let path = POST_TYPE + '?per_page=24&_embed';

    if ( termId ) {
        path += '&' + TAXONOMY + '=' + encodeURIComponent( termId );
    }

    if ( currentSearch ) {
        path += '&search=' + encodeURIComponent( currentSearch );
    }

    renderItems( await getJSON( path ) );
}
 
async function buildFilters() {
	const terms = await getJSON( TAXONOMY + '?per_page=100&hide_empty=true' );
	const bar = document.querySelector( '#filters' );
 
	const all = document.createElement( 'button' );
	all.textContent = 'All';
	all.addEventListener( 'click', () => loadItems() );
	bar.append( all );
 
	for ( const term of terms ) {
		const btn = document.createElement( 'button' );
		btn.textContent = toText( term.name );
		btn.addEventListener( 'click', () => loadItems( term.id ) );
		bar.append( btn );
	}
}
 
async function start() {
    try {
        await buildFilters();

        const search = document.querySelector('#search');

        search.addEventListener('input', () => {
            currentSearch = search.value;
            loadItems();
        });

        await loadItems();
    } catch ( err ) {
        document.querySelector( '#menu' ).textContent =
            'Could not load content. ' + err.message;
    }
}
 
start();