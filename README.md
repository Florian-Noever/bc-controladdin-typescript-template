# BC ControlAddIn Typescript Template

This is a typescript template to be integrated in Business Central as a ControlAddIn.
The bundled build result is the javascript source that can be used by BC.

## How to use the template

1. Clone this Repository
2. Open a Terminal in the root of the Project and execute `npm install` (requires NodeJS to be installed).
3. In the Terminal run `npm run build` to build the Project. The build result is `<projectname>.bundle.js`.
4. Copy this file into the BC Workspace and use it in your ControlAddIn as the `StartupScript`.

## How to Call Functions from AL code

See [BC ControlAddIn Helper](https://github.com/Florian-Noever/bc-controladdin-helper#how-to-call-functions-from-al-code)

## How to call an AL Event from Typescript

See [BC ControlAddIn Helper](https://github.com/Florian-Noever/bc-controladdin-helper#how-to-call-an-al-event-from-typescript)
