# PS2AI website

Plain HTML, CSS and JavaScript. No build step. Open `index.html` in a browser to view it.

To publish, upload everything in this folder to the root of your web host.

- Enquiry address: first line of code in `assets/site.js`, plus the footer of every `.html` file and the left column of `contact.html`
- Phone number and contact person: in the footer of every `.html` file, and in `contact.html`
- GST number: put it between the quotes after `const GSTIN` near the top of `assets/site.js`. It then appears in every footer, on Contact and on How we work
- Colours and type: top of `assets/site.css` (`--band` is the large dark areas, `--brand` the small accents)
- Illustrations: `assets/images`, drawn for this site as SVG, so they stay sharp at any size. Their greys are set inside each file
- The menu and footer repeat in every `.html` file, so change them in all of them
- The contact form opens the visitor's email app. It does not store anything
