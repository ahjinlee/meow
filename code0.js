gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDcatObjects1= [];
gdjs.Untitled_32sceneCode.GDcatObjects2= [];
gdjs.Untitled_32sceneCode.GDcatObjects3= [];
gdjs.Untitled_32sceneCode.GDgroundtileObjects1= [];
gdjs.Untitled_32sceneCode.GDgroundtileObjects2= [];
gdjs.Untitled_32sceneCode.GDgroundtileObjects3= [];
gdjs.Untitled_32sceneCode.GDcanObjects1= [];
gdjs.Untitled_32sceneCode.GDcanObjects2= [];
gdjs.Untitled_32sceneCode.GDcanObjects3= [];
gdjs.Untitled_32sceneCode.GDmouseObjects1= [];
gdjs.Untitled_32sceneCode.GDmouseObjects2= [];
gdjs.Untitled_32sceneCode.GDmouseObjects3= [];
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1= [];
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects2= [];
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects3= [];
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1= [];
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects2= [];
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects3= [];
gdjs.Untitled_32sceneCode.GDmeowObjects1= [];
gdjs.Untitled_32sceneCode.GDmeowObjects2= [];
gdjs.Untitled_32sceneCode.GDmeowObjects3= [];
gdjs.Untitled_32sceneCode.GDConfettiObjects1= [];
gdjs.Untitled_32sceneCode.GDConfettiObjects2= [];
gdjs.Untitled_32sceneCode.GDConfettiObjects3= [];
gdjs.Untitled_32sceneCode.GDcanjuiceObjects1= [];
gdjs.Untitled_32sceneCode.GDcanjuiceObjects2= [];
gdjs.Untitled_32sceneCode.GDcanjuiceObjects3= [];
gdjs.Untitled_32sceneCode.GDPixelTrailObjects1= [];
gdjs.Untitled_32sceneCode.GDPixelTrailObjects2= [];
gdjs.Untitled_32sceneCode.GDPixelTrailObjects3= [];
gdjs.Untitled_32sceneCode.GDcheeseObjects1= [];
gdjs.Untitled_32sceneCode.GDcheeseObjects2= [];
gdjs.Untitled_32sceneCode.GDcheeseObjects3= [];
gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects1= [];
gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects2= [];
gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects3= [];
gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects1= [];
gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects2= [];
gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects3= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects3= [];
gdjs.Untitled_32sceneCode.GDNewSprite2Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite2Objects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite2Objects3= [];


gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcanObjects1Objects = Hashtable.newFrom({"can": gdjs.Untitled_32sceneCode.GDcanObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcatObjects1Objects = Hashtable.newFrom({"cat": gdjs.Untitled_32sceneCode.GDcatObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcanjuiceObjects1Objects = Hashtable.newFrom({"canjuice": gdjs.Untitled_32sceneCode.GDcanjuiceObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDmouseObjects2Objects = Hashtable.newFrom({"mouse": gdjs.Untitled_32sceneCode.GDmouseObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDleft_95959595waypointObjects2Objects = Hashtable.newFrom({"left_waypoint": gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects2});
gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("left_waypoint"), gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects2);
/* Reuse gdjs.Untitled_32sceneCode.GDmouseObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDmouseObjects2Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDleft_95959595waypointObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDmouseObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmouseObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmouseObjects2[i].returnVariable(gdjs.Untitled_32sceneCode.GDmouseObjects2[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDmouseObjects1Objects = Hashtable.newFrom({"mouse": gdjs.Untitled_32sceneCode.GDmouseObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDright_95959595waypointObjects1Objects = Hashtable.newFrom({"right_waypoint": gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1});
gdjs.Untitled_32sceneCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Untitled_32sceneCode.GDmouseObjects1 */
gdjs.copyArray(runtimeScene.getObjects("right_waypoint"), gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDmouseObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDright_95959595waypointObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDmouseObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmouseObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmouseObjects1[i].returnVariable(gdjs.Untitled_32sceneCode.GDmouseObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.Untitled_32sceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("mouse"), gdjs.Untitled_32sceneCode.GDmouseObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmouseObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmouseObjects2[i].getVariableString(gdjs.Untitled_32sceneCode.GDmouseObjects2[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmouseObjects2[k] = gdjs.Untitled_32sceneCode.GDmouseObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmouseObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDmouseObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmouseObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmouseObjects2[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmouseObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmouseObjects2[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mouse"), gdjs.Untitled_32sceneCode.GDmouseObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmouseObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmouseObjects1[i].getVariableString(gdjs.Untitled_32sceneCode.GDmouseObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmouseObjects1[k] = gdjs.Untitled_32sceneCode.GDmouseObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmouseObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDmouseObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmouseObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmouseObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmouseObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmouseObjects1[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Untitled_32sceneCode.eventsList3 = function(runtimeScene) {

};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcatObjects1Objects = Hashtable.newFrom({"cat": gdjs.Untitled_32sceneCode.GDcatObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDmouseObjects1Objects = Hashtable.newFrom({"mouse": gdjs.Untitled_32sceneCode.GDmouseObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDConfettiObjects1Objects = Hashtable.newFrom({"Confetti": gdjs.Untitled_32sceneCode.GDConfettiObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcatObjects2Objects = Hashtable.newFrom({"cat": gdjs.Untitled_32sceneCode.GDcatObjects2});
gdjs.Untitled_32sceneCode.asyncCallback13110884 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("cat"), gdjs.Untitled_32sceneCode.GDcatObjects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcatObjects2Objects, 300, 0, "");
}
gdjs.Untitled_32sceneCode.localVariables.length = 0;
}
gdjs.Untitled_32sceneCode.idToCallbackMap.set(13110884, gdjs.Untitled_32sceneCode.asyncCallback13110884);
gdjs.Untitled_32sceneCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
for (const obj of gdjs.Untitled_32sceneCode.GDcatObjects1) asyncObjectsList.addObject("cat", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Untitled_32sceneCode.asyncCallback13110884(runtimeScene, asyncObjectsList)), 13110884, asyncObjectsList);
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcatObjects1Objects = Hashtable.newFrom({"cat": gdjs.Untitled_32sceneCode.GDcatObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcanObjects1Objects = Hashtable.newFrom({"can": gdjs.Untitled_32sceneCode.GDcanObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPixelTrailObjects1Objects = Hashtable.newFrom({"PixelTrail": gdjs.Untitled_32sceneCode.GDPixelTrailObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcheeseObjects1Objects = Hashtable.newFrom({"cheese": gdjs.Untitled_32sceneCode.GDcheeseObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDleft_95959595waypoint2Objects1Objects = Hashtable.newFrom({"left_waypoint2": gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcheeseObjects1Objects = Hashtable.newFrom({"cheese": gdjs.Untitled_32sceneCode.GDcheeseObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDright_95959595waypoint2Objects1Objects = Hashtable.newFrom({"right_waypoint2": gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcheeseObjects1Objects = Hashtable.newFrom({"cheese": gdjs.Untitled_32sceneCode.GDcheeseObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcatObjects1Objects = Hashtable.newFrom({"cat": gdjs.Untitled_32sceneCode.GDcatObjects1});
gdjs.Untitled_32sceneCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("left_waypoint"), gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1);
gdjs.copyArray(runtimeScene.getObjects("right_waypoint"), gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("can"), gdjs.Untitled_32sceneCode.GDcanObjects1);
gdjs.copyArray(runtimeScene.getObjects("cat"), gdjs.Untitled_32sceneCode.GDcatObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcanObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcatObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDcanObjects1 */
gdjs.copyArray(runtimeScene.getObjects("meow"), gdjs.Untitled_32sceneCode.GDmeowObjects1);
gdjs.Untitled_32sceneCode.GDcanjuiceObjects1.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDcanObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDcanObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/player/pickups/meow.mp3", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmeowObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmeowObjects1[i].getBehavior("Text").setText("I need can" + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcanjuiceObjects1Objects, (( gdjs.Untitled_32sceneCode.GDcanObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDcanObjects1[0].getCenterXInScene()), (( gdjs.Untitled_32sceneCode.GDcanObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDcanObjects1[0].getCenterYInScene()), "");
}
}

}


{


gdjs.Untitled_32sceneCode.eventsList2(runtimeScene);
}


{


gdjs.Untitled_32sceneCode.eventsList3(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("cat"), gdjs.Untitled_32sceneCode.GDcatObjects1);
gdjs.copyArray(runtimeScene.getObjects("mouse"), gdjs.Untitled_32sceneCode.GDmouseObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcatObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDmouseObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDcatObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDcatObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDcatObjects1[k] = gdjs.Untitled_32sceneCode.GDcatObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDcatObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDcatObjects1 */
gdjs.Untitled_32sceneCode.GDConfettiObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDConfettiObjects1Objects, (( gdjs.Untitled_32sceneCode.GDcatObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDcatObjects1[0].getCenterXInScene()), (( gdjs.Untitled_32sceneCode.GDcatObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDcatObjects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDcatObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDcatObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("can"), gdjs.Untitled_32sceneCode.GDcanObjects1);
gdjs.copyArray(runtimeScene.getObjects("cat"), gdjs.Untitled_32sceneCode.GDcatObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcatObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcanObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDcatObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDcatObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDcatObjects1[k] = gdjs.Untitled_32sceneCode.GDcatObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDcatObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDcanObjects1 */
gdjs.Untitled_32sceneCode.GDPixelTrailObjects1.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDcanObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDcanObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPixelTrailObjects1Objects, (( gdjs.Untitled_32sceneCode.GDcanObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDcanObjects1[0].getCenterXInScene()), (( gdjs.Untitled_32sceneCode.GDcanObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDcanObjects1[0].getCenterYInScene()), "");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("cheese"), gdjs.Untitled_32sceneCode.GDcheeseObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDcheeseObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].getVariableString(gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDcheeseObjects1[k] = gdjs.Untitled_32sceneCode.GDcheeseObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDcheeseObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDcheeseObjects1 */
gdjs.copyArray(runtimeScene.getObjects("right_waypoint2"), gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDcheeseObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].addForceTowardObject((gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects1.length !== 0 ? gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects1[0] : null), 200, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("cheese"), gdjs.Untitled_32sceneCode.GDcheeseObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDcheeseObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].getVariableString(gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDcheeseObjects1[k] = gdjs.Untitled_32sceneCode.GDcheeseObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDcheeseObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDcheeseObjects1 */
gdjs.copyArray(runtimeScene.getObjects("left_waypoint"), gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDcheeseObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].addForceTowardObject((gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1.length !== 0 ? gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1[0] : null), 200, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("cheese"), gdjs.Untitled_32sceneCode.GDcheeseObjects1);
gdjs.copyArray(runtimeScene.getObjects("left_waypoint2"), gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcheeseObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDleft_95959595waypoint2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDcheeseObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDcheeseObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].returnVariable(gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("cheese"), gdjs.Untitled_32sceneCode.GDcheeseObjects1);
gdjs.copyArray(runtimeScene.getObjects("right_waypoint2"), gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcheeseObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDright_95959595waypoint2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDcheeseObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDcheeseObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].returnVariable(gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDcheeseObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("cat"), gdjs.Untitled_32sceneCode.GDcatObjects1);
gdjs.copyArray(runtimeScene.getObjects("cheese"), gdjs.Untitled_32sceneCode.GDcheeseObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcheeseObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDcatObjects1Objects, 250, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDcatObjects1 */
/* Reuse gdjs.Untitled_32sceneCode.GDcheeseObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDcheeseObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDcheeseObjects1[i].addForceTowardObject((gdjs.Untitled_32sceneCode.GDcatObjects1.length !== 0 ? gdjs.Untitled_32sceneCode.GDcatObjects1[0] : null), 300, 0);
}
}
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDcatObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDcatObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDcatObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDgroundtileObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDgroundtileObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDgroundtileObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDcanObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDcanObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDcanObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDmouseObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDmouseObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDmouseObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDmeowObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDmeowObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDmeowObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDConfettiObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDConfettiObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDConfettiObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDcanjuiceObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDcanjuiceObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDcanjuiceObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDPixelTrailObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPixelTrailObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDPixelTrailObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDcheeseObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDcheeseObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDcheeseObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects3.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects3.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects3.length = 0;

gdjs.Untitled_32sceneCode.eventsList5(runtimeScene);
gdjs.Untitled_32sceneCode.GDcatObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDcatObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDcatObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDgroundtileObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDgroundtileObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDgroundtileObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDcanObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDcanObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDcanObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDmouseObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDmouseObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDmouseObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDmeowObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDmeowObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDmeowObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDConfettiObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDConfettiObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDConfettiObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDcanjuiceObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDcanjuiceObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDcanjuiceObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDPixelTrailObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPixelTrailObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDPixelTrailObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDcheeseObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDcheeseObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDcheeseObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDleft_9595waypoint2Objects3.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDright_9595waypoint2Objects3.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects3.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
