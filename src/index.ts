import ALHelper from '@floriannoever/bc-controladdin-helper/ALHelper';
import ALLogger from '@floriannoever/bc-controladdin-helper/ALLogger';

ALLogger.init();

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const hostElement = ALHelper.ensureHostElement();

// Makes the function available to be called in AL
ALHelper.makeFunctionAccessible(someGlobalFunction);

// Calls the AL event OnControlReady with the given data
const datetime = new Date(Date.now());
ALHelper.invokeEvent('OnControlReady', 'Control Ready Event. Time: ', datetime.toLocaleTimeString());

ALLogger.info('ControlAddIn', 'Firing ControlReady');
ALHelper.invokeEvent('ControlReady');

// Example. Remove for Production
function someGlobalFunction(): void {
    window.alert('Hello, from the Control Add-in!');
}
