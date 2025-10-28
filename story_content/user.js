function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6WMwGAjHGu1":
        Script1();
        break;
      case "5xnN2k40rv0":
        Script2();
        break;
      case "5opXGlX3Xlt":
        Script3();
        break;
      case "6kiKr8W1lOj":
        Script4();
        break;
  }
}

function Script1()
{
  var player = GetPlayer();
var newVar = player.GetVar("dien1");
newVar = newVar.toUpperCase();
player.SetVar("dien1", newVar);
}

function Script2()
{
  var player = GetPlayer();
var newVar = player.GetVar("dien2");
newVar = newVar.toUpperCase();
player.SetVar("dien2", newVar);
}

function Script3()
{
  var player = GetPlayer();
var newVar = player.GetVar("dien3");
newVar = newVar.toUpperCase();
player.SetVar("dien3", newVar);
}

function Script4()
{
  var player = GetPlayer();
var newVar = player.GetVar("dien4");
newVar = newVar.toUpperCase();
player.SetVar("dien4", newVar);
}

