assert.equal(mode,'home');
assert.equal($('startLabel').textContent,'Begin journey');
assert($('fresh').hidden&&$('openFiles').hidden);
for(const el of choices){
 el.focus=()=>{document.activeElement=el;el.onfocus()};
 el.click=()=>el.onclick()
}
assert(navigateMenu('ArrowDown'));assert.equal(selectedLaunch,$('openOptions'));
navigateMenu('Enter');assert.equal(mode,'pause');assert(!$('options').hidden);
navigateMenu('Escape');assert.equal(mode,'home');assert(!$('home').inert);
navigateMenu('ArrowDown');navigateMenu('Enter');assert(!$('controls').hidden);
$('back').onclick();assert.equal(mode,'home');
navigateMenu('ArrowDown');assert.equal(selectedLaunch,$('begin'));
let presses=0;
document.documentElement={requestFullscreen(){presses++;throw Error('Denied')}};
launchDisplay();launchDisplay();assert.equal(presses,1);assert(!theatre);
play();level=4;pause();$('toTitle').onclick();
assert.equal(mode,'home');assert.equal(saved('auto').level,4);
assert.equal($('startLabel').textContent,'Continue journey');
assert.match($('lastPlace').textContent,/Chapter 05/);
assert(!$('fresh').hidden&&!$('openFiles').hidden);
$('fresh').onclick();assert(!$('ask').hidden);$('back').onclick();
assert.equal(mode,'home');assert.equal(saved('auto').level,4);
$('openFiles').onclick();assert(!$('files').hidden);assert.equal($('slots').children.length,4);
$('back').onclick();assert.equal(mode,'home');
play();pause();const storeItem=localStorage.setItem;localStorage.setItem=()=>{throw Error('Quota')};
$('toTitle').onclick();assert.equal(mode,'pause');assert.match($('memory').textContent,/Could not save/);
localStorage.setItem=storeItem;$('toTitle').onclick();assert.equal(mode,'home');
let testPad={mapping:'standard',axes:[0,1],buttons:[]};
Object.defineProperty(window,'navigator',{configurable:true,value:{getGamepads:()=>[null,testPad]}});
pollMenuPad();pollMenuPad();assert.equal(selectedLaunch,$('openFiles'));
testPad.axes[1]=0;pollMenuPad();testPad.axes[1]=-1;pollMenuPad();assert.equal(selectedLaunch,$('begin'));
navigateMenu('Enter');assert(passage);passage.fn();assert.equal(mode,'play');assert.equal(level,4);
console.log('Title navigation, fullscreen denial, controller edges, saves, cancellation and resume passed');
