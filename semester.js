/* =====================================================================
   WHICH SYSTEMS SHOW ON THE FRONT PAGE
   ---------------------------------------------------------------------
   1. Set CURRENT to the rotation you want students to see.
      "all" shows every system.
   2. Each rotation is a list of short names. Use any of these:

        hunter       Hunter: The Reckoning
        blades       Blades in the Dark
        kob          Kids on Bikes
        shadowrun    Shadowrun Anarchy
        daggerheart  Daggerheart
        cthulhu      Call of Cthulhu
        bladerunner  Blade Runner
        startrek     Star Trek Adventures
        starwars     Star Wars: Force and Destiny

   3. Keep the quotes and commas exactly as shown.
   4. To preview a rotation without changing what students see, open:
        your-site-address/index.html?show=fall-2027
   ===================================================================== */

var CURRENT = "all";

var ROTATIONS = {
  "all": ["hunter", "blades", "kob", "shadowrun", "daggerheart", "cthulhu", "bladerunner", "startrek", "starwars"],

  // Examples — rename these and change the lists however you like:
  "spring-2027": ["blades", "kob", "daggerheart", "cthulhu", "bladerunner"],
  "fall-2027":   ["hunter", "shadowrun", "startrek", "starwars", "daggerheart"]
};
