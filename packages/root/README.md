# Single-SPA Root

This is a root configuration application for testing the React MFE Boilerplate microfrontend.

## Quick Start (Development Mode)

1. Build the MFE:
```bash
cd ../react-mfe-boilerplate
npm run build
```

2. Start root (serves MFE files from dist):
```bash
cd root
npm run dev
# Runs on http://localhost:3002
# Serves MFE files from ../../dist via /mfe route
```

3. Open `http://localhost:3002` - the root will load the MFE from `/mfe/main.js`

**Note:** When you make changes to the MFE:
1. Rebuild it: `cd ../react-mfe-boilerplate && npm run build`
   - Or use `npm run build:watch` for automatic rebuilds on file changes
2. Refresh the browser

## How It Works

- The root registers the `@react-mfe-boilerplate` microfrontend
- It loads the MFE's lifecycle functions (bootstrap, mount, unmount)
- The MFE mounts into the `#single-spa-application:@react-mfe-boilerplate` element
- Single-spa handles routing and lifecycle management

## Troubleshooting

- **CORS errors**: Make sure CORS is enabled in the MFE dev server
- **Module not found**: Check that the MFE is built and the path is correct
- **Blank page**: Check browser console for errors

