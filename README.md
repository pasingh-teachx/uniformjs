# School Uniform Designer

A comprehensive web-based tool for designing and customizing school uniforms with realistic previews.

## Features

### Views
- **Boys Front View** - Front design for boys' uniforms
- **Boys Back View** - Back design for boys' uniforms
- **Girls Front View** - Front design for girls' uniforms
- **Girls Back View** - Back design for girls' uniforms

### Uniform Styles
- **Polo Shirt** - Classic polo with collar
- **Button-up Shirt** - Formal button-down shirt
- **Dress** (Girls only) - School dress with pleats
- **Sweater** - Pullover sweater with ribbed details

### Design Options

#### Color Customization
1. **Preset Colors** - Click any color box to apply instantly
   - White, Black, Navy Blue, Brown, Green, Red, Orange, Purple

2. **Color Picker** - Use the color wheel for custom colors
   - Visual color selection
   - Hex code input (e.g., #1E3A8A)
   - Real-time preview

#### Design Types
- **Solid Color** - Single color throughout
- **Two-Tone Design** - Different colors for:
  - Collar and trim
  - Button placket
  - Sleeve cuffs
  - Hem details

### Logo Options

#### Preset Logos
- **Star** - Golden star emblem
- **Shield** - School shield design
- **Eagle** - Circle with eagle motif
- **None** - No logo

#### Custom Upload
- Upload any PNG file with transparent background
- Automatically positioned on uniform
- Adjustable size (30-100px)

### Export
- Download your design as SVG file
- High-quality vector format
- Perfect for printing or further editing

## How to Use

1. **Open the Website**
   - Open `index.html` in any modern web browser
   - Or run a local server: `python3 -m http.server 8000`
   - Navigate to `http://localhost:8000`

2. **Select View**
   - Choose gender (Boys/Girls)
   - Choose orientation (Front/Back)

3. **Choose Style**
   - Select from dropdown menu
   - Note: Dress is only available for girls

4. **Pick Design Type**
   - Select "Solid Color" for single color
   - Select "Two-Tone Design" for accent colors

5. **Customize Colors**
   - Click preset color boxes for quick selection
   - Or use color picker for custom colors
   - Enter hex codes directly for precise matching

6. **Add Logo** (Optional)
   - Click a preset logo design
   - Or upload your own PNG file
   - Adjust logo size with slider

7. **Export Design**
   - Click "Export Design" button
   - Save SVG file to your computer

## Browser Compatibility

Works with all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## File Structure

```
/testbed/
├── index.html      # Main HTML structure
├── styles.css      # Styling and layout
├── script.js       # Interactive functionality
└── README.md       # This file
```

## Technical Details

- **Pure JavaScript** - No frameworks required
- **SVG Graphics** - Scalable vector graphics for crisp rendering
- **Responsive Design** - Works on different screen sizes
- **Real-time Preview** - See changes instantly
- **No Backend Required** - Runs entirely in browser

## Customization

The website uses SVG for all uniform designs, making it easy to:
- Modify uniform shapes
- Add new styles
- Adjust proportions
- Create new designs

## Tips

- **Two-Tone Designs**: Perfect for creating contrasting collars and trim
- **Logo Placement**: Logos automatically position on the uniform chest area
- **Color Matching**: Use hex codes to match exact school colors
- **Export Quality**: SVG format preserves quality at any size

## Support

For best results:
- Use PNG files with transparent backgrounds for custom logos
- Ensure your browser supports modern JavaScript features
- Use a display with good color accuracy for design work

Enjoy designing your school uniforms!

