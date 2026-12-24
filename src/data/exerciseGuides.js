export const EXERCISE_GUIDES = {
  // ==========================================
  // PUSHING FAMILY
  // ==========================================
  "Incline Push-Ups": {
    engagement: ["Pectorals", "Anterior Delts", "Core", "Triceps"],
    setup: "Place your hands on an elevated bench, bar, or sturdy ledge slightly wider than shoulder-width with a posterior pelvic tilt and braced core.",
    execution: [
      { phase: "Descent", instruction: "Lower your chest toward the elevated surface with elbows tucked at roughly a 45-degree angle." },
      { phase: "Protraction", instruction: "Press through your palms and actively round your upper back slightly at the top." },
      { phase: "Lockout", instruction: "Lock your elbows completely while keeping ribs tucked and hips aligned." }
    ]
  },
  "Strict Standard Push-Ups": {
    engagement: ["Chest", "Triceps", "Core", "Serratus Anterior"],
    setup: "Assume a high plank position with hands shoulder-width apart, fingers spread, glutes squeezed, and core braced tight.",
    execution: [
      { phase: "Descent", instruction: "Lower your body until your chest hovers just above the floor." },
      { phase: "Alignment", instruction: "Keep hips and shoulders moving together as one rigid plank." },
      { phase: "Lockout", instruction: "Press upward until elbows are fully locked out." }
    ]
  },
  "Diamond Push-Ups": {
    engagement: ["Triceps Brachii", "Inner Chest", "Anterior Delts"],
    setup: "Place your hands together under your sternum so your thumbs and index fingers form a diamond shape.",
    execution: [
      { phase: "Descent", instruction: "Lower your chest toward your hands while keeping elbows tucked close to your ribs." },
      { phase: "Bottom", instruction: "Pause briefly just above your hands without losing shoulder tension." },
      { phase: "Press", instruction: "Drive through your palms and triceps to full lockout." }
    ]
  },
  "Decline Push-Ups": {
    engagement: ["Upper Chest", "Anterior Delts", "Triceps", "Core"],
    setup: "Elevate your feet on a box, bench, or step with hands planted on the floor under your shoulders.",
    execution: [
      { phase: "Descent", instruction: "Lower your upper chest smoothly toward the floor while resisting hip sag." },
      { phase: "Control", instruction: "Maintain a slight 45-degree elbow track to protect the shoulder joint." },
      { phase: "Lockout", instruction: "Press back to the starting plank with full elbow extension." }
    ]
  },
  "Pseudo Planche Push-Ups": {
    engagement: ["Anterior Delts", "Upper Chest", "Serratus Anterior", "Core"],
    setup: "Assume a push-up stance with hands turned slightly outward and positioned lower near your waist or lower ribs.",
    execution: [
      { phase: "Lean", instruction: "Shift your shoulders forward past your wrists and protract your shoulder blades." },
      { phase: "Descent", instruction: "Lower your body while maintaining that forward shoulder lean." },
      { phase: "Press", instruction: "Push back up without letting your shoulders drift backward over your hands." }
    ]
  },

  "Incline One-Arm Push-Ups": {
    engagement: ["Chest", "Anterior Deltoid", "Core Obliques", "Triceps"],
    setup: "Place your working hand on an elevated bench or bar and spread your feet wide for a stable base.",
    execution: [
      { phase: "Descent", instruction: "Tuck your non-working hand behind your back and lower your chest under control." },
      { phase: "Elbow Tracking", instruction: "Keep your working elbow near a 45-degree angle rather than flaring wide." },
      { phase: "Press", instruction: "Drive through your palm while keeping hips square to the bench." }
    ]
  },
  "Archer Push-Ups": {
    engagement: ["Chest", "Triceps", "Serratus Anterior", "Core"],
    setup: "Set your hands significantly wider than shoulder-width on the floor in a strong plank.",
    execution: [
      { phase: "Descent", instruction: "Shift your weight toward one side, bending that elbow while keeping the opposite arm straight." },
      { phase: "Bottom", instruction: "Bring your chest close to the working hand with minimal hip rotation." },
      { phase: "Press", instruction: "Return to center and alternate sides on each rep." }
    ]
  },
  "Band-Assisted One-Arm Push-Up": {
    engagement: ["Chest", "Triceps", "Obliques", "Core"],
    setup: "Anchor a resistance band to a high rig or pull-up bar and loop it around your torso or hips in a one-arm plank.",
    execution: [
      { phase: "Load", instruction: "Keep your free hand behind your back and let the band lightly deload the bottom of the rep." },
      { phase: "Descent", instruction: "Lower with strict tempo while keeping shoulders and hips square." },
      { phase: "Press", instruction: "Drive up through your working arm to full lockout." }
    ]
  },
  "One-Arm Push-Up Negatives": {
    engagement: ["Chest", "Anterior Deltoid", "Rotational Core"],
    setup: "Start in a top one-arm push-up position with feet wide and free hand tucked behind your back.",
    execution: [
      { phase: "Descent", instruction: "Lower over 4 to 5 seconds while resisting twisting or lateral collapse." },
      { phase: "Bottom", instruction: "Touch your chest softly to the floor." },
      { phase: "Reset", instruction: "Use both hands or drop to your knees to return to the top." }
    ]
  },
  "Freestanding One-Arm Push-Up": {
    engagement: ["Unilateral Pectoral Chain", "Deep Core", "Obliques"],
    setup: "Place your working hand beneath your chest, widen your feet for balance, and tuck your non-working hand behind your back.",
    execution: [
      { phase: "Descent", instruction: "Lower with control while keeping your hips square to the floor." },
      { phase: "Bottom", instruction: "Lightly touch your chest or chin to the mat." },
      { phase: "Lockout", instruction: "Press powerfully to full elbow lockout." }
    ]
  },

  "Planche Leans": {
    engagement: ["Anterior Delts", "Serratus Anterior", "Wrists", "Core"],
    setup: "Start in a hollow-body plank with hands turned slightly outward and shoulders protracted.",
    execution: [
      { phase: "Lean", instruction: "Shift your shoulders forward past your wrists while keeping elbows locked straight." },
      { phase: "Hold", instruction: "Squeeze glutes and quads to prevent any lower-back sag." },
      { phase: "Release", instruction: "Return smoothly to neutral plank at the end of the interval." }
    ]
  },
  "Frog Stand": {
    engagement: ["Anterior Deltoids", "Triceps", "Wrist Flexors", "Core"],
    setup: "Squat down with hands shoulder-width apart, fingers spread wide, and elbows slightly bent.",
    execution: [
      { phase: "Initiation", instruction: "Rest your inner knees on the backs of your arms or elbows." },
      { phase: "Weight Shift", instruction: "Look slightly ahead on the floor and shift your center of mass forward." },
      { phase: "Float", instruction: "Lift both feet off the floor and balance through finger and palm pressure." }
    ]
  },
  "Tuck Planche Hold": {
    engagement: ["Anterior Delts", "Chest", "Serratus Anterior", "Core"],
    setup: "Support yourself on parallettes or floor hands with locked elbows and protracted shoulders.",
    execution: [
      { phase: "Tuck", instruction: "Pull knees tightly to your chest and lift your hips to shoulder height." },
      { phase: "Lean", instruction: "Maintain enough forward lean to keep your center of gravity over your hands." },
      { phase: "Hold", instruction: "Breathe steadily while holding straight elbows." }
    ]
  },
  "Tuck Planche Push-Ups": {
    engagement: ["Anterior Delts", "Upper Chest", "Triceps", "Core"],
    setup: "Enter a solid tuck planche hold on parallettes or the floor with locked elbows.",
    execution: [
      { phase: "Descent", instruction: "Bend your elbows back and slightly inward while keeping your tuck elevated." },
      { phase: "Bottom", instruction: "Pause briefly without dropping your knees to the floor." },
      { phase: "Press", instruction: "Push back up to a locked-out tuck planche." }
    ]
  },
  "Advanced Tuck Planche Hold": {
    engagement: ["Anterior Delts", "Core", "Serratus Anterior", "Triceps"],
    setup: "Support on parallettes or floor with straight arms and protracted shoulder blades.",
    execution: [
      { phase: "Extension", instruction: "Open your hip angle slightly so your thighs move away from your chest while keeping your back flat." },
      { phase: "Hold", instruction: "Keep your hips level with your shoulders throughout the hold." },
      { phase: "Exit", instruction: "Lower your feet down under control." }
    ]
  },

  "Advanced Tuck Planche Push-Ups": {
    engagement: ["Anterior Delts", "Upper Chest", "Triceps", "Core"],
    setup: "Hold an advanced tuck planche with straight arms and depressed, protracted shoulders.",
    execution: [
      { phase: "Descent", instruction: "Lower your chest toward hand height while maintaining hip elevation." },
      { phase: "Control", instruction: "Keep forearms vertical or slightly angled to protect elbows." },
      { phase: "Press", instruction: "Press smoothly back to full lockout." }
    ]
  },
  "Straddle Planche Hold": {
    engagement: ["Anterior Delts", "Chest", "Core", "Adductors"],
    setup: "Press or kick up into a horizontal body line on parallettes or floor with legs spread wide.",
    execution: [
      { phase: "Alignment", instruction: "Keep shoulders pushed far forward over the wrists with elbows locked." },
      { phase: "Hold", instruction: "Point toes and keep hips aligned with your shoulder girdle." },
      { phase: "Exit", instruction: "Lower down with control." }
    ]
  },
  "Straddle Planche Push-Ups": {
    engagement: ["Shoulders", "Chest", "Triceps", "Core"],
    setup: "Establish a straddle planche hold with locked elbows and rigid core tension.",
    execution: [
      { phase: "Descent", instruction: "Lower your torso horizontally by bending your elbows with control." },
      { phase: "Bottom", instruction: "Maintain body tension without letting legs drop." },
      { phase: "Press", instruction: "Drive back to full straight-arm lockout." }
    ]
  },
  "Full Planche Hold": {
    engagement: ["Elite Shoulder Chain", "Chest", "Core", "Glutes"],
    setup: "Support your entire body horizontally off the ground with legs together and elbows locked.",
    execution: [
      { phase: "Lean", instruction: "Maintain extreme forward shoulder lean and posterior pelvic tilt." },
      { phase: "Hold", instruction: "Keep ankles, knees, and glutes locked into one straight line." },
      { phase: "Exit", instruction: "Lower down smoothly without collapsing." }
    ]
  },
  "Full Planche Push-Up": {
    engagement: ["Supreme Pushing Chain", "Shoulders", "Core"],
    setup: "Begin in a locked-out full planche hold with rigid straight-body alignment.",
    execution: [
      { phase: "Descent", instruction: "Lower as a single rigid lever until shoulders reach hand height." },
      { phase: "Control", instruction: "Avoid hip piking or lumbar arching." },
      { phase: "Press", instruction: "Press back to full straight-arm lockout." }
    ]
  },

  // ==========================================
  // PULLING & LEVER FAMILY
  // ==========================================
  "Dead Hangs": {
    engagement: ["Lats", "Spinal Decompressors", "Grip Strength"],
    setup: "Take an overhand grip on a pull-up bar and let your entire body hang relaxed with straight arms.",
    execution: [
      { phase: "Relaxation", instruction: "Breathe steadily and allow gravity to decompress your shoulders and spine." },
      { phase: "Hold", instruction: "Maintain a secure grip for the prescribed duration." }
    ]
  },
  "Scapular Pulls": {
    engagement: ["Lower Traps", "Lats", "Grip Strength", "Rhomboids"],
    setup: "Hang from a pull-up bar with straight arms and a firm overhand grip.",
    execution: [
      { phase: "Depression", instruction: "Without bending your elbows, pull your shoulder blades down and back to lift your chest." },
      { phase: "Pause", instruction: "Hold briefly at the active hang position." },
      { phase: "Return", instruction: "Lower smoothly back to a dead hang." }
    ]
  },
  "Australian Inverted Rows": {
    engagement: ["Rhomboids", "Mid Traps", "Biceps", "Posterior Delts"],
    setup: "Set a bar at waist height, grip it with an overhand stance, and walk feet forward into a rigid plank.",
    execution: [
      { phase: "Pull", instruction: "Pull your sternum toward the bar by driving elbows back." },
      { phase: "Squeeze", instruction: "Pinch shoulder blades together at the top." },
      { phase: "Descent", instruction: "Lower under control until arms are straight." }
    ]
  },
  "Eccentric Pull-Up Negatives": {
    engagement: ["Lats", "Brachialis", "Biceps", "Grip"],
    setup: "Jump or step up so your chin clears the pull-up bar with strong shoulder engagement.",
    execution: [
      { phase: "Hold", instruction: "Pause briefly at the top to establish tension." },
      { phase: "Descent", instruction: "Lower yourself over 4 to 5 seconds until elbows lock out." },
      { phase: "Reset", instruction: "Step down safely to reset for the next rep." }
    ]
  },
  "Strict Dead-Stop Pull-Ups": {
    engagement: ["Lats", "Biceps", "Rear Delts", "Upper Back"],
    setup: "Start from a full dead hang with zero swinging or kipping.",
    execution: [
      { phase: "Pull", instruction: "Drive elbows down and back to pull your chest toward the bar." },
      { phase: "Apex", instruction: "Bring chin or upper chest over the bar." },
      { phase: "Descent", instruction: "Lower completely to a dead-hang stop before starting the next rep." }
    ]
  },

  "Archer Pull-Ups": {
    engagement: ["Lats", "Biceps", "Upper Back", "Grip"],
    setup: "Take a wide overhand grip on the pull-up bar and engage your core.",
    execution: [
      { phase: "Pull", instruction: "Pull toward one hand while extending the opposite arm straight out to the side." },
      { phase: "Apex", instruction: "Bring your chin over the working hand." },
      { phase: "Descent", instruction: "Lower to a dead hang and alternate sides." }
    ]
  },
  "Typewriter Pull-Ups": {
    engagement: ["Lats", "Biceps", "Rear Delts", "Core"],
    setup: "Pull up until your chest is near bar height, keeping your torso high.",
    execution: [
      { phase: "Traverse", instruction: "Shift horizontally from one hand toward the other while keeping your chin above the bar." },
      { phase: "Control", instruction: "Avoid swinging or dropping your hips." },
      { phase: "Descent", instruction: "Lower smoothly back to a dead hang." }
    ]
  },
  "Band-Assisted One-Arm Pull-Up": {
    engagement: ["Lats", "Biceps", "Forearms", "Core"],
    setup: "Loop a resistance band from the bar under one foot or knee and grip the bar with one hand.",
    execution: [
      { phase: "Pull", instruction: "Initiate with scapular depression and pull your chest toward your working hand." },
      { phase: "Apex", instruction: "Resist twisting your torso as you clear the bar." },
      { phase: "Descent", instruction: "Lower under control to full extension." }
    ]
  },
  "One-Arm Lock-Offs": {
    engagement: ["Lats", "Biceps", "Brachialis", "Grip"],
    setup: "Pull up with both hands or step onto a box, then release one arm to hold an isometric angle.",
    execution: [
      { phase: "Hold", instruction: "Maintain elbow flexion at the top, 90 degrees, or bottom lock-off angle." },
      { phase: "Stability", instruction: "Keep shoulders depressed and torso still." },
      { phase: "Exit", instruction: "Lower smoothly and switch sides." }
    ]
  },
  "Full One-Arm Pull-Up": {
    engagement: ["Unilateral Lats", "Biceps", "Core", "Grip"],
    setup: "Hang from a single arm with shoulder packed and body still.",
    execution: [
      { phase: "Pull", instruction: "Pull powerfully to bring your chin over the bar without excessive kipping." },
      { phase: "Control", instruction: "Keep legs quiet and core braced." },
      { phase: "Descent", instruction: "Lower under control to a dead hang." }
    ]
  },

  "Feet-Elevated Inverted Rows": {
    engagement: ["Mid Traps", "Rhomboids", "Posterior Delts", "Core"],
    setup: "Place your heels or toes on a bench or box and grip a low bar with hands under shoulders.",
    execution: [
      { phase: "Pull", instruction: "Pull your chest to the bar while keeping your body straight." },
      { phase: "Squeeze", instruction: "Hold peak retraction briefly." },
      { phase: "Descent", instruction: "Lower to full arm extension." }
    ]
  },
  "Tuck Front Lever Hold": {
    engagement: ["Lats", "Rear Delts", "Core", "Serratus Anterior"],
    setup: "Hang from the bar, pull knees tightly to your chest, and rotate backward until your back is horizontal.",
    execution: [
      { phase: "Alignment", instruction: "Keep arms locked straight and shoulders depressed." },
      { phase: "Hold", instruction: "Maintain a flat horizontal torso without hip sag." },
      { phase: "Exit", instruction: "Lower smoothly back to a hang." }
    ]
  },
  "Tuck Front Lever Rows": {
    engagement: ["Lats", "Mid Traps", "Biceps", "Core"],
    setup: "Hold a horizontal tuck front lever with straight arms.",
    execution: [
      { phase: "Pull", instruction: "Row your torso up toward the bar while keeping hips level." },
      { phase: "Pause", instruction: "Touch upper chest or ribs if able without losing tuck." },
      { phase: "Lower", instruction: "Extend arms back to the horizontal tuck hold." }
    ]
  },
  "Advanced Tuck Front Lever Hold": {
    engagement: ["Lats", "Core", "Posterior Chain", "Shoulders"],
    setup: "Enter a tuck front lever and extend your hips slightly so thighs move away from your chest.",
    execution: [
      { phase: "Hold", instruction: "Keep your back flat and parallel to the floor with locked elbows." },
      { phase: "Breathe", instruction: "Brace your abs to prevent lumbar arching." },
      { phase: "Exit", instruction: "Lower under control." }
    ]
  },
  "Single-Leg Front Lever Hold": {
    engagement: ["Lats", "Obliques", "Core", "Hip Flexors"],
    setup: "Hold a front lever with one leg extended straight and the opposite leg tucked.",
    execution: [
      { phase: "Alignment", instruction: "Keep the extended leg inline with your horizontal torso." },
      { phase: "Hold", instruction: "Resist twisting and keep arms straight." },
      { phase: "Exit", instruction: "Lower safely and switch legs across sets." }
    ]
  },

  "Ice Cream Makers": {
    engagement: ["Lats", "Biceps", "Core", "Shoulders"],
    setup: "Pull up to the top of a pull-up bar, then pivot backward into a tuck or straddle front lever.",
    execution: [
      { phase: "Pivot", instruction: "Extend your arms as your body moves to the horizontal lever position." },
      { phase: "Return", instruction: "Pull back up to the top bar position with control." },
      { phase: "Repeat", instruction: "Maintain smooth rhythm without swinging." }
    ]
  },
  "Front Lever Negatives": {
    engagement: ["Lats", "Core", "Posterior Chain", "Grip"],
    setup: "Start from an inverted hang or top pull-up position with a straight body line.",
    execution: [
      { phase: "Descent", instruction: "Lower your straight body horizontally toward the floor over 4 to 6 seconds." },
      { phase: "Lockout", instruction: "Keep arms straight and glutes squeezed throughout." },
      { phase: "Reset", instruction: "Drop to the hang and reset." }
    ]
  },
  "Straddle Front Lever Hold": {
    engagement: ["Lats", "Core", "Adductors", "Posterior Delts"],
    setup: "Lift into a front lever with elbows locked and legs spread wide.",
    execution: [
      { phase: "Hold", instruction: "Maintain a horizontal line from shoulders to ankles." },
      { phase: "Tension", instruction: "Depress lats and brace core continuously." },
      { phase: "Exit", instruction: "Lower smoothly to a hang." }
    ]
  },
  "Full Front Lever Hold": {
    engagement: ["Elite Lats", "Core", "Glutes", "Posterior Chain"],
    setup: "Hang from the bar and lift your straight, closed body to horizontal.",
    execution: [
      { phase: "Hold", instruction: "Keep hips, knees, and toes locked in one straight plane." },
      { phase: "Stability", instruction: "Prevent hip drop with strong lat and core engagement." },
      { phase: "Exit", instruction: "Lower under control." }
    ]
  },
  "Full Front Lever Rows": {
    engagement: ["Supreme Pulling Chain", "Lats", "Rhomboids", "Core"],
    setup: "Establish a full straight-body front lever hold with locked elbows.",
    execution: [
      { phase: "Pull", instruction: "Row your body up toward the bar while maintaining straight-leg alignment." },
      { phase: "Peak", instruction: "Hold briefly at maximum contraction." },
      { phase: "Lower", instruction: "Return smoothly to the horizontal lever." }
    ]
  },

  "German Hang": {
    engagement: ["Shoulder Mobility", "Anterior Delts", "Pecs", "Biceps"],
    setup: "Grip rings or a bar and rotate backward through an inverted hang until arms extend behind your back.",
    execution: [
      { phase: "Descent", instruction: "Lower only to a comfortable shoulder-extension range with control." },
      { phase: "Hold", instruction: "Breathe calmly and avoid forcing end-range joint pain." },
      { phase: "Exit", instruction: "Return carefully through the inverted hang." }
    ]
  },
  "Skin the Cat": {
    engagement: ["Shoulders", "Core", "Lats", "Grip"],
    setup: "Hang from rings or a bar, tuck knees to chest, and pull through to an inverted hang.",
    execution: [
      { phase: "Rotate", instruction: "Lower backward into a controlled German hang." },
      { phase: "Return", instruction: "Reverse the motion back through the inverted hang to a dead hang." },
      { phase: "Control", instruction: "Keep elbows straight and tempo steady." }
    ]
  },
  "Tuck Back Lever Hold": {
    engagement: ["Biceps", "Anterior Delts", "Lower Back", "Core"],
    setup: "Rotate through an inverted hang into a horizontal back lever with knees tucked tightly.",
    execution: [
      { phase: "Hold", instruction: "Keep arms locked straight and hips level with shoulders." },
      { phase: "Alignment", instruction: "Maintain slight posterior pelvic tilt to protect the lower back." },
      { phase: "Exit", instruction: "Lower smoothly back to a hang." }
    ]
  },
  "Straddle Back Lever Hold": {
    engagement: ["Biceps", "Shoulders", "Core", "Glutes"],
    setup: "Extend into a horizontal back lever with legs spread wide.",
    execution: [
      { phase: "Hold", instruction: "Keep elbows locked, toes pointed, and torso flat." },
      { phase: "Tension", instruction: "Engage glutes and abs to avoid sagging." },
      { phase: "Exit", instruction: "Return safely through the hang." }
    ]
  },
  "Full Back Lever Hold": {
    engagement: ["Elite Biceps & Shoulder Chain", "Core", "Glutes"],
    setup: "Rotate into a horizontal back lever with legs together and straight.",
    execution: [
      { phase: "Hold", instruction: "Hold a rigid horizontal body line with locked elbows." },
      { phase: "Breathe", instruction: "Maintain steady breathing under tension." },
      { phase: "Exit", instruction: "Lower under control." }
    ]
  },

  "Chest-To-Bar Pull-Ups": {
    engagement: ["Lats", "Upper Back", "Biceps", "Rear Delts"],
    setup: "Grip the bar slightly wider than shoulder-width in a dead hang.",
    execution: [
      { phase: "Pull", instruction: "Pull explosively by driving elbows down and back." },
      { phase: "Target", instruction: "Touch your upper chest or sternum to the bar." },
      { phase: "Descent", instruction: "Lower smoothly to full arm extension." }
    ]
  },
  "Straight Bar Dips": {
    engagement: ["Triceps", "Lower Chest", "Anterior Delts", "Core"],
    setup: "Support yourself above a straight bar with arms locked and shoulders depressed.",
    execution: [
      { phase: "Descent", instruction: "Lean slightly forward and lower until chest nears the bar." },
      { phase: "Bottom", instruction: "Keep elbows tucked rather than flaring out." },
      { phase: "Press", instruction: "Press back to full lockout." }
    ]
  },
  "Kipping Cast Drills": {
    engagement: ["Core", "Hip Flexors", "Lats", "Shoulders"],
    setup: "Hang from the bar and establish a controlled hollow-to-arch swing.",
    execution: [
      { phase: "Cast", instruction: "Drive chest forward into an arch, then snap hips and knees upward." },
      { phase: "Pull-Down", instruction: "Press down on the bar as hips rise to simulate transition timing." },
      { phase: "Reset", instruction: "Keep amplitude controlled and safe." }
    ]
  },
  "Band-Assisted Bar Muscle-Up": {
    engagement: ["Lats", "Chest", "Triceps", "Core"],
    setup: "Loop a heavy band over the bar and place one foot or knee securely inside.",
    execution: [
      { phase: "Explosion", instruction: "Pull high and lean chest over the bar." },
      { phase: "Transition", instruction: "Roll wrists and elbows forward over the bar." },
      { phase: "Press", instruction: "Lock out into a straight-bar support." }
    ]
  },
  "Strict Bar Muscle-Up": {
    engagement: ["Lats", "Chest", "Triceps", "Explosive Power Chain"],
    setup: "Hang from the bar with minimal swing and strong grip.",
    execution: [
      { phase: "Pull", instruction: "Pull aggressively to bring sternum and hips to the bar." },
      { phase: "Transition", instruction: "Shift wrists over the bar without dropping momentum." },
      { phase: "Lockout", instruction: "Press out into a full straight-arm dip support." }
    ]
  },

  // ==========================================
  // DIPS & LOWER BODY FAMILY
  // ==========================================
  "Support Hold": {
    engagement: ["Triceps", "Anterior Delts", "Chest", "Core"],
    setup: "Grip parallel bars or rings and lock arms straight with shoulders depressed.",
    execution: [
      { phase: "Alignment", instruction: "Keep body vertical or slightly leaned forward with glutes braced." },
      { phase: "Hold", instruction: "Maintain locked elbows for the target time." }
    ]
  },
  "Dip Negatives": {
    engagement: ["Chest", "Triceps", "Anterior Delts"],
    setup: "Start in a locked-out support hold on parallel bars.",
    execution: [
      { phase: "Descent", instruction: "Lower over 4 to 5 seconds with slight forward torso lean." },
      { phase: "Bottom", instruction: "Stop before excessive shoulder impingement." },
      { phase: "Reset", instruction: "Step up or use assistance to return to the top." }
    ]
  },
  "Parallel Bar Dips": {
    engagement: ["Triceps", "Lower Chest", "Anterior Delts"],
    setup: "Start at the top of parallel bars with elbows locked and core braced.",
    execution: [
      { phase: "Descent", instruction: "Lower until upper arms reach roughly parallel to the floor." },
      { phase: "Press", instruction: "Drive through palms to full lockout." }
    ]
  },
  "Ring Dips": {
    engagement: ["Chest", "Triceps", "Shoulders", "Stabilizers"],
    setup: "Support yourself on gymnastics rings with arms locked and straps vertical.",
    execution: [
      { phase: "Descent", instruction: "Lower under control while keeping rings close to your ribs." },
      { phase: "Press", instruction: "Press up to lockout with slight external rotation at the top." }
    ]
  },
  "Weighted Dips": {
    engagement: ["Chest", "Triceps", "Anterior Delts", "Core"],
    setup: "Secure a dip belt or dumbbell between thighs and enter a support hold.",
    execution: [
      { phase: "Descent", instruction: "Lower smoothly with controlled tempo and stable shoulders." },
      { phase: "Press", instruction: "Drive back to full lockout without swinging." }
    ]
  },

  "Bodyweight Air Squats": {
    engagement: ["Quads", "Glutes", "Calves", "Core"],
    setup: "Stand with feet shoulder-width apart and toes slightly turned out.",
    execution: [
      { phase: "Descent", instruction: "Sit hips back and down until crease passes knee level." },
      { phase: "Ascent", instruction: "Drive through full foot with chest upright." }
    ]
  },
  "Reverse Lunges": {
    engagement: ["Glutes", "Quads", "Hamstrings", "Core"],
    setup: "Stand tall with feet hip-width apart and hands braced or at sides.",
    execution: [
      { phase: "Step", instruction: "Step one foot backward and lower until rear knee nearly touches the floor." },
      { phase: "Drive", instruction: "Push through the front heel to return to standing." }
    ]
  },
  "Bulgarian Split Squats": {
    engagement: ["Quads", "Glutes", "Hip Flexors", "Balance"],
    setup: "Elevate your rear foot on a bench and step the front foot forward enough for vertical shin control.",
    execution: [
      { phase: "Descent", instruction: "Lower straight down until front thigh nears parallel." },
      { phase: "Ascent", instruction: "Drive through the front mid-foot and heel to stand." }
    ]
  },
  "Single-Leg Romanian Deadlifts": {
    engagement: ["Hamstrings", "Glutes", "Spinal Erectors", "Core"],
    setup: "Balance on one leg with a soft knee and braced torso.",
    execution: [
      { phase: "Hinge", instruction: "Push hips back while extending the rear leg until torso is near parallel." },
      { phase: "Return", instruction: "Drive hips forward through glute and hamstring contraction." }
    ]
  },
  "Wall Sits": {
    engagement: ["Quads", "Glutes", "Core"],
    setup: "Lean your back flat against a wall and slide down until knees are at roughly 90 degrees.",
    execution: [
      { phase: "Hold", instruction: "Keep shins vertical, heels flat, and breathing steady." }
    ]
  },

  "Glute Bridges": {
    engagement: ["Glutes", "Hamstrings", "Core"],
    setup: "Lie on your back with knees bent, feet flat hip-width apart, and arms by your sides.",
    execution: [
      { phase: "Drive", instruction: "Press through heels to lift hips until torso forms a straight line." },
      { phase: "Lower", instruction: "Lower with control without over-arching the lower back." }
    ]
  },
  "Single-Leg Glute Bridges": {
    engagement: ["Glutes", "Hamstrings", "Obliques"],
    setup: "Set up in a bridge position and extend one leg straight or off the floor.",
    execution: [
      { phase: "Drive", instruction: "Lift hips evenly through the planted heel without rotating the pelvis." },
      { phase: "Lower", instruction: "Lower under control and switch sides." }
    ]
  },
  "Sliding Hamstring Curls": {
    engagement: ["Hamstrings", "Glutes", "Core"],
    setup: "Lie on your back with heels on sliders or a smooth surface and hips lifted.",
    execution: [
      { phase: "Curl", instruction: "Pull heels toward your glutes while keeping hips elevated." },
      { phase: "Extend", instruction: "Slide legs back out slowly under tension." }
    ]
  },
  "Nordic Hamstring Curl Negatives": {
    engagement: ["Hamstrings", "Calves", "Core"],
    setup: "Kneel on a padded surface with ankles anchored securely and hips extended.",
    execution: [
      { phase: "Descent", instruction: "Lower your torso forward as slowly as possible using hamstring braking." },
      { phase: "Reset", instruction: "Catch with hands and push back up to reset." }
    ]
  },
  "Full Nordic Curl": {
    engagement: ["Hamstrings", "Glutes", "Core"],
    setup: "Kneel with ankles anchored and body aligned from knees to shoulders.",
    execution: [
      { phase: "Descent", instruction: "Lower smoothly to the floor with controlled eccentric tension." },
      { phase: "Ascent", instruction: "Pull yourself back upright using hamstrings without hip piking." }
    ]
  },

  "Deep Cossack Squats": {
    engagement: ["Adductors", "Quads", "Glutes", "Ankles"],
    setup: "Take a wide stance with toes slightly out and chest upright.",
    execution: [
      { phase: "Shift", instruction: "Sit deeply into one hip while straightening the opposite leg." },
      { phase: "Return", instruction: "Press through the working foot to shift to the other side." }
    ]
  },
  "Single-Leg Step-Downs": {
    engagement: ["Quads", "Glute Medius", "Ankle Stabilizers"],
    setup: "Stand on one leg atop a low box or step with the other foot hovering.",
    execution: [
      { phase: "Descent", instruction: "Lower slowly until the opposite heel taps the floor." },
      { phase: "Ascent", instruction: "Stand back up using the working leg." }
    ]
  },
  "Box Pistol Squats": {
    engagement: ["Quads", "Glutes", "Hip Flexors"],
    setup: "Stand on one leg in front of a bench or box with the free leg extended forward.",
    execution: [
      { phase: "Descent", instruction: "Sit back under control until lightly touching the box." },
      { phase: "Ascent", instruction: "Drive through the mid-foot to stand without bouncing." }
    ]
  },
  "Counter-Weighted Pistol Squats": {
    engagement: ["Quads", "Ankle Mobility", "Core"],
    setup: "Hold a light plate or dumbbell out in front of your chest for balance.",
    execution: [
      { phase: "Descent", instruction: "Squat on one leg while keeping the opposite leg elevated." },
      { phase: "Ascent", instruction: "Stand tall while maintaining heel contact." }
    ]
  },
  "Freestanding Pistol Squat": {
    engagement: ["Quads", "Glutes", "Core", "Ankle Stabilizers"],
    setup: "Stand on one leg with the non-working leg extended straight ahead.",
    execution: [
      { phase: "Descent", instruction: "Lower deeply into a single-leg squat with control." },
      { phase: "Ascent", instruction: "Drive through the working foot back to upright lockout." }
    ]
  },

  "Deep Curtsy Squats": {
    engagement: ["Glute Medius", "Quads", "Adductors", "Ankles"],
    setup: "Stand tall, then step one foot diagonally behind your standing leg.",
    execution: [
      { phase: "Descent", instruction: "Lower deeply while keeping the front heel planted and knee tracking." },
      { phase: "Ascent", instruction: "Drive through the front leg back to standing." }
    ]
  },
  "Elevated Shrimp Squats": {
    engagement: ["Quads", "Glutes", "Ankle Stabilizers"],
    setup: "Stand on one leg and hold your rear foot or ankle behind you.",
    execution: [
      { phase: "Descent", instruction: "Lower until the back knee lightly kisses the floor." },
      { phase: "Ascent", instruction: "Press up through the standing heel to full extension." }
    ]
  },
  "Assisted Dragon Squat": {
    engagement: ["Hip Rotators", "Quads", "Ankles", "Core"],
    setup: "Hold a vertical pole or strap lightly with one hand while balancing on one leg.",
    execution: [
      { phase: "Thread", instruction: "Lower into a single-leg squat while sweeping the rear leg behind." },
      { phase: "Ascent", instruction: "Use minimal arm assistance to return to standing." }
    ]
  },
  "Box Dragon Squat Negatives": {
    engagement: ["Quads", "Glutes", "Ankle Mobility"],
    setup: "Stand on one leg above a low box or target.",
    execution: [
      { phase: "Descent", instruction: "Lower over 4 seconds into the dragon squat position." },
      { phase: "Reset", instruction: "Stand back up with assistance if needed." }
    ]
  },
  "Freestanding Dragon Squat": {
    engagement: ["Full Lower Body Chain", "Core", "Ankle Stabilizers"],
    setup: "Balance on one leg in an open space with arms extended for counterbalance.",
    execution: [
      { phase: "Descent", instruction: "Sweep the free leg behind and across as you lower into a deep squat." },
      { phase: "Ascent", instruction: "Drive through the working foot to return to standing." }
    ]
  },

  // ==========================================
  // CORE, FLAG & INVERSION FAMILY
  // ==========================================
  "Dead Hang Knee Raises": {
    engagement: ["Lower Abs", "Hip Flexors", "Grip"],
    setup: "Hang from a pull-up bar with shoulders active and legs still.",
    execution: [
      { phase: "Raise", instruction: "Curl pelvis up and bring knees toward chest without swinging." },
      { phase: "Lower", instruction: "Lower slowly back to a controlled hang." }
    ]
  },
  "Hanging Straight-Leg Raises": {
    engagement: ["Abs", "Hip Flexors", "Lats", "Grip"],
    setup: "Hang from the bar with straight legs and braced core.",
    execution: [
      { phase: "Raise", instruction: "Lift straight legs to parallel or higher with minimal momentum." },
      { phase: "Lower", instruction: "Descend under control back to the hang." }
    ]
  },
  "Toes-to-Bar": {
    engagement: ["Rectus Abdominis", "Hip Flexors", "Lats", "Grip"],
    setup: "Hang from a pull-up bar with active shoulders.",
    execution: [
      { phase: "Raise", instruction: "Lift straight legs upward until toes tap the bar." },
      { phase: "Lower", instruction: "Control the descent without wild swinging." }
    ]
  },
  "Hanging Oblique Raises": {
    engagement: ["Obliques", "Rectus Abdominis", "Grip"],
    setup: "Hang from the bar with legs together and shoulders packed.",
    execution: [
      { phase: "Raise", instruction: "Lift knees or straight legs slightly to one side to target obliques." },
      { phase: "Lower", instruction: "Return to center and alternate sides." }
    ]
  },
  "Tuck Hanging Windshield Wipers": {
    engagement: ["Obliques", "Core", "Grip", "Lats"],
    setup: "Hang from the bar and raise tucked knees to hip height.",
    execution: [
      { phase: "Rotate", instruction: "Pivot hips smoothly from side to side while keeping knees elevated." },
      { phase: "Exit", instruction: "Lower legs down under control." }
    ]
  },

  "Side Plank Hold": {
    engagement: ["Obliques", "Quadratus Lumborum", "Glute Medius", "Shoulder"],
    setup: "Prop on one forearm or hand with feet stacked and body in a straight line.",
    execution: [
      { phase: "Hold", instruction: "Lift hips high and resist sagging for the duration." }
    ]
  },
  "Copenhagen Plank Hold": {
    engagement: ["Adductors", "Obliques", "Core"],
    setup: "Set up in a side plank with top leg supported on a bench and bottom leg hovering.",
    execution: [
      { phase: "Hold", instruction: "Keep hips stacked and body straight throughout the interval." }
    ]
  },
  "Hanging Oblique Crunches": {
    engagement: ["Obliques", "Abs", "Grip"],
    setup: "Hang from a bar or straps with torso braced.",
    execution: [
      { phase: "Crunch", instruction: "Bring one knee toward the same-side elbow with controlled rotation." },
      { phase: "Return", instruction: "Lower and alternate sides." }
    ]
  },
  "Clutch Flag Hold": {
    engagement: ["Obliques", "Lats", "Shoulders", "Core"],
    setup: "Grip a vertical pole with one arm high and the other supporting low near waist height.",
    execution: [
      { phase: "Hold", instruction: "Press through the bottom arm and pull with the top arm to hold a diagonal or horizontal flag." }
    ]
  },
  "Tuck Human Flag Hold": {
    engagement: ["Obliques", "Lats", "Deltoids", "Core"],
    setup: "Grip a vertical pole with straight arms and lift into a tucked side flag.",
    execution: [
      { phase: "Hold", instruction: "Keep shoulders stacked and hips elevated with controlled breathing." }
    ]
  },

  "Reverse Crunches": {
    engagement: ["Lower Abs", "Transverse Abdominis", "Hip Flexors"],
    setup: "Lie flat with hands anchored lightly and lower back pressed into the floor.",
    execution: [
      { phase: "Curl", instruction: "Curl hips off the floor to bring knees toward chest." },
      { phase: "Lower", instruction: "Lower smoothly without arching the lumbar spine." }
    ]
  },
  "Ab Wheel / Ring Rollouts (Knees)": {
    engagement: ["Rectus Abdominis", "Lats", "Serratus Anterior", "Core"],
    setup: "Kneel with hands on an ab wheel or low rings and pelvis posteriorly tilted.",
    execution: [
      { phase: "Rollout", instruction: "Extend forward slowly without letting hips drop or lower back arch." },
      { phase: "Pull", instruction: "Draw back to start using abs and lats." }
    ]
  },
  "Tuck Dragon Flag Raises": {
    engagement: ["Rectus Abdominis", "Upper Back", "Shoulders"],
    setup: "Lie on a bench holding an anchor behind your head with knees tucked.",
    execution: [
      { phase: "Raise", instruction: "Pivot on upper back to lift tucked hips vertically." },
      { phase: "Lower", instruction: "Lower slowly under control without resting weight on the neck." }
    ]
  },
  "Straddle Dragon Flag Hold": {
    engagement: ["Obliques", "Abs", "Adductors", "Core"],
    setup: "Raise into a dragon flag position and open legs wide into a straddle.",
    execution: [
      { phase: "Hold", instruction: "Maintain a rigid horizontal or angled hover." }
    ]
  },
  "Single-Leg Dragon Flag Lowers": {
    engagement: ["Unilateral Core Chain", "Obliques"],
    setup: "Start vertical on your upper back with secure hand grip.",
    execution: [
      { phase: "Lower", instruction: "Lower with asymmetric leg control while resisting pelvic twist." },
      { phase: "Switch", instruction: "Alternate sides across sets." }
    ]
  },

  "Full Dragon Flag Negatives": {
    engagement: ["Full Core", "Lats", "Spinal Erectors", "Glutes"],
    setup: "Anchor hands behind your head and start vertical in a straight-body plank.",
    execution: [
      { phase: "Descent", instruction: "Lower as one rigid body over 5 seconds without hip bending." }
    ]
  },
  "Full Straight-Body Dragon Flag": {
    engagement: ["Elite Core & Posterior Chain", "Lats"],
    setup: "Grip a bench or pole anchor with body flat and rigid.",
    execution: [
      { phase: "Ascent", instruction: "Lift your entire straight body to vertical." },
      { phase: "Descent", instruction: "Lower smoothly back down under control." }
    ]
  },
  "Weighted Dragon Flag Negatives": {
    engagement: ["Advanced Core", "Serratus", "Spinal Stabilizers"],
    setup: "Secure a light ankle weight or dumbbell safely and start vertical.",
    execution: [
      { phase: "Descent", instruction: "Execute a slow, controlled negative against the added leverage." }
    ]
  },
  "Dragon Flag Flutter Kicks": {
    engagement: ["Deep Core", "Hip Flexors", "Obliques"],
    setup: "Hold a rigid dragon flag hover with straight legs.",
    execution: [
      { phase: "Flutter", instruction: "Perform small vertical kicks while keeping hips completely still." }
    ]
  },
  "Straddle-to-Full Press Dragon Flag": {
    engagement: ["Supreme Calisthenics Core", "Full Body Chain"],
    setup: "Grip anchor firmly with body flat on the mat.",
    execution: [
      { phase: "Ascent", instruction: "Press up in a straddle and snap legs together at vertical." },
      { phase: "Descent", instruction: "Lower closed and rigid without crashing." }
    ]
  },

  "Wrist Conditioning": {
    engagement: ["Wrist Flexors", "Forearm Extensors", "Finger Pointers"],
    setup: "Kneel on a mat with hands under shoulders and fingers spread wide.",
    execution: [
      { phase: "Load", instruction: "Shift weight gently forward and laterally over locked elbows." },
      { phase: "Decompress", instruction: "Press finger pads to lift palm heels slightly with control." }
    ]
  },
  "Hollow Body Holds": {
    engagement: ["Rectus Abdominis", "Transverse Abdominis", "Hip Flexors", "Glutes"],
    setup: "Lie supine with arms overhead, glutes squeezed, and lower back pressed flat.",
    execution: [
      { phase: "Hold", instruction: "Lift shoulders and straight legs slightly off the floor while maintaining zero lumbar gap." }
    ]
  },
  "Chest-to-Wall Handstand Hold": {
    engagement: ["Shoulders", "Upper Traps", "Triceps", "Core"],
    setup: "Kick or walk up a wall until chest and thighs face the wall with hands near the base.",
    execution: [
      { phase: "Alignment", instruction: "Push the floor away, tuck ribs, and hold a straight vertical line." }
    ]
  },
  "Wall-Facing Shoulder Taps": {
    engagement: ["Shoulders", "Core", "Anti-Rotation Stabilizers"],
    setup: "Hold a chest-to-wall handstand with feet narrow and hips steady.",
    execution: [
      { phase: "Tap", instruction: "Shift weight slightly and tap opposite shoulder without rotating hips." }
    ]
  },
  "Freestanding Handstand Hold": {
    engagement: ["Full Body", "Shoulders", "Core", "Proprioceptors"],
    setup: "Kick up into a balanced handstand with active fingers and locked elbows.",
    execution: [
      { phase: "Balance", instruction: "Use fingertip and heel pressure to stay stacked over your hands." }
    ]
  },

  "Pike Push-Ups": {
    engagement: ["Anterior Deltoids", "Triceps", "Upper Chest", "Core"],
    setup: "Set up in a high pike with hips stacked over shoulders and straight legs.",
    execution: [
      { phase: "Descent", instruction: "Lower head slightly forward of hands with elbows tucked." },
      { phase: "Press", instruction: "Drive back to full lockout." }
    ]
  },
  "Elevated Pike Push-Ups": {
    engagement: ["Anterior Deltoids", "Upper Chest", "Triceps", "Upper Back"],
    setup: "Elevate feet on a box or bench and walk hands inward toward vertical.",
    execution: [
      { phase: "Descent", instruction: "Lower head vertically ahead of hands while bracing core." },
      { phase: "Press", instruction: "Press straight up to lockout." }
    ]
  },
  "Wall-Supported Eccentric HSPU": {
    engagement: ["Shoulder Girdle", "Triceps", "Upper Traps", "Core"],
    setup: "Start in a chest-to-wall handstand with tight body alignment.",
    execution: [
      { phase: "Descent", instruction: "Lower over 4 seconds with controlled elbow tuck." },
      { phase: "Reset", instruction: "Walk down safely between reps." }
    ]
  },
  "Strict Wall Handstand Push-Ups": {
    engagement: ["Shoulders", "Triceps", "Upper Back", "Core"],
    setup: "Kick up to chest-to-wall handstand with hands slightly wider than shoulder-width.",
    execution: [
      { phase: "Descent", instruction: "Lower head smoothly to mat or abmat." },
      { phase: "Press", instruction: "Press straight up and lock out overhead." }
    ]
  },
  "Freestanding Handstand Push-Ups": {
    engagement: ["Elite Shoulder & Core Chain", "Stabilizers"],
    setup: "Balance in a freestanding handstand in an open area.",
    execution: [
      { phase: "Descent", instruction: "Lower under tight balance control." },
      { phase: "Press", instruction: "Drive back up to locked-out balance." }
    ]
  },

  "Seated Pike Compression Lifts": {
    engagement: ["Hip Flexors", "Lower Abs", "Quads"],
    setup: "Sit tall with straight legs together and hands planted beside knees.",
    execution: [
      { phase: "Lift", instruction: "Depress shoulders and lift heels off the floor using compression." },
      { phase: "Lower", instruction: "Lower smoothly without rounding excessively." }
    ]
  },
  "Tuck L-Sit Hold": {
    engagement: ["Abs", "Triceps", "Serratus Anterior", "Hip Flexors"],
    setup: "Support on parallettes or floor with locked arms and knees pulled to chest.",
    execution: [
      { phase: "Hold", instruction: "Keep shoulders depressed and hold a clean tuck." }
    ]
  },
  "Single-Leg Extended L-Sit": {
    engagement: ["Hip Flexors", "Quads", "Abs", "Triceps"],
    setup: "Support on parallettes with straight arms.",
    execution: [
      { phase: "Extend", instruction: "Lock one leg straight horizontally while keeping the other tucked." },
      { phase: "Switch", instruction: "Alternate legs across sets." }
    ]
  },
  "Freestanding L-Sit Hold": {
    engagement: ["Rectus Abdominis", "Quads", "Hip Flexors", "Triceps"],
    setup: "Support on parallettes, rings, or floor with arms locked.",
    execution: [
      { phase: "Lift", instruction: "Hold both straight legs parallel to the floor." }
    ]
  },
  "V-Sit Compression Hold": {
    engagement: ["Upper/Lower Abs", "Hip Flexors", "Quads", "Shoulders"],
    setup: "Support on parallettes or high blocks with locked arms.",
    execution: [
      { phase: "Compression", instruction: "Drive straight legs above horizontal into a sharp V-shape." }
    ]
  },

  // ==========================================
  // ACCESSORY & CONDITIONING POOL
  // ==========================================
  "Scapular Push-Ups": {
    engagement: ["Serratus Anterior", "Pectorals", "Core"],
    setup: "Hold a high plank with locked elbows.",
    execution: [
      { phase: "Protract", instruction: "Push floor away to round upper back." },
      { phase: "Retract", instruction: "Squeeze shoulder blades together without bending elbows." }
    ]
  },
  "Band Pull-Aparts": {
    engagement: ["Rear Delts", "Mid Traps", "Rhomboids"],
    setup: "Hold a light band at shoulder height with arms extended.",
    execution: [
      { phase: "Pull", instruction: "Pull band apart to chest level with controlled return." }
    ]
  },
  "Ring Face Pulls": {
    engagement: ["External Rotators", "Rear Delts", "Rhomboids"],
    setup: "Lean back from low rings with arms extended.",
    execution: [
      { phase: "Pull", instruction: "Pull rings toward temples while rotating thumbs back." }
    ]
  },
  "Wall Slides": {
    engagement: ["Lower Traps", "Serratus Anterior", "Rotator Cuff"],
    setup: "Stand with back, head, and forearms against a wall.",
    execution: [
      { phase: "Slide", instruction: "Raise arms overhead while maintaining wall contact." }
    ]
  },
  "External Rotations": {
    engagement: ["Infraspinatus", "Teres Minor", "Rear Delts"],
    setup: "Anchor a band at elbow height with elbow tucked to ribs.",
    execution: [
      { phase: "Rotate", instruction: "Rotate forearm outward slowly and return with control." }
    ]
  },
  "Jefferson Curls": {
    engagement: ["Spinal Erectors", "Hamstrings", "Glutes"],
    setup: "Stand on a low box holding a light weight.",
    execution: [
      { phase: "Roll", instruction: "Segmentally curl spine down one vertebra at a time, then reverse." }
    ]
  },
  "Single-Leg Calf Raises": {
    engagement: ["Gastrocnemius", "Soleus", "Achilles"],
    setup: "Stand on one foot near a wall or ledge for light balance.",
    execution: [
      { phase: "Rise", instruction: "Press onto ball of foot to peak height and lower slowly." }
    ]
  },
  "Tibialis Raises": {
    engagement: ["Tibialis Anterior", "Shin Stabilizers"],
    setup: "Lean upper back against a wall with heels slightly forward.",
    execution: [
      { phase: "Lift", instruction: "Pull toes up toward shins and lower with control." }
    ]
  },

  "Ring Turned-Out Support Hold": {
    engagement: ["Chest", "Biceps", "Anterior Delts", "Stabilizers"],
    setup: "Support on rings with arms locked and rings turned outward.",
    execution: [
      { phase: "Hold", instruction: "Keep shoulders depressed and body rigid." }
    ]
  },
  "Ring Bulgarian Dips": {
    engagement: ["Chest", "Triceps", "Shoulders", "Core"],
    setup: "Support on rings with hands turned out and torso leaned forward.",
    execution: [
      { phase: "Descent", instruction: "Lower deep while keeping rings angled outward." },
      { phase: "Press", instruction: "Drive back to support." }
    ]
  },
  "Pelican Curls": {
    engagement: ["Biceps", "Brachialis", "Anterior Delts"],
    setup: "Grip low rings behind your body with elbows extended.",
    execution: [
      { phase: "Curl", instruction: "Pull shoulders forward and curl body up using biceps." }
    ]
  },

  "Burpees": {
    engagement: ["Full Body", "Cardiovascular System"],
    setup: "Stand tall with feet hip-width apart.",
    execution: [
      { phase: "Transition", instruction: "Drop to plank, complete a clean push-up if programmed, snap feet forward, and jump." }
    ]
  },
  "Mountain Climbers": {
    engagement: ["Core", "Hip Flexors", "Shoulders"],
    setup: "Start in a high plank with hands under shoulders.",
    execution: [
      { phase: "Drive", instruction: "Alternate driving knees toward chest while keeping hips level." }
    ]
  },
  "Jumping Jacks": {
    engagement: ["Calves", "Shoulders", "Cardiovascular System"],
    setup: "Stand upright with arms at sides.",
    execution: [
      { phase: "Cycle", instruction: "Jump feet wide while raising arms overhead, then return." }
    ]
  },
  "High Knees": {
    engagement: ["Hip Flexors", "Calves", "Core"],
    setup: "Stand tall with arms ready.",
    execution: [
      { phase: "Drive", instruction: "Jog in place driving knees to hip height with quick cadence." }
    ]
  },
  "Box Jumps": {
    engagement: ["Glutes", "Quads", "Calves", "Core"],
    setup: "Face a sturdy plyo box with feet shoulder-width apart.",
    execution: [
      { phase: "Jump", instruction: "Swing arms and land softly on top with full hip extension." },
      { phase: "Exit", instruction: "Step down carefully." }
    ]
  },
  "Broad Jumps": {
    engagement: ["Glutes", "Hamstrings", "Quads", "Core"],
    setup: "Stand with feet hip-width apart in a balanced athletic stance.",
    execution: [
      { phase: "Launch", instruction: "Hinge, swing arms forward, and stick the landing softly." }
    ]
  },
  "Superman Holds": {
    engagement: ["Spinal Erectors", "Glutes", "Rear Delts"],
    setup: "Lie prone with arms extended overhead and legs straight.",
    execution: [
      { phase: "Hold", instruction: "Lift chest, arms, and thighs off the floor without neck strain." }
    ]
  },
  "Reverse Hyperextensions": {
    engagement: ["Glutes", "Hamstrings", "Lower Back"],
    setup: "Lie face down with hips at the edge of a bench or machine.",
    execution: [
      { phase: "Lift", instruction: "Raise straight legs to hip height using glutes and lower smoothly." }
    ]
  },

  "Walking Lunges": {
    engagement: ["Quads", "Glutes", "Hamstrings", "Core"],
    setup: "Stand tall with hands on hips or at sides.",
    execution: [
      { phase: "Step", instruction: "Step forward into a lunge, lower gently, and drive through to step forward with the opposite leg." }
    ]
  },
  "Sissy Squats": {
    engagement: ["Quads", "Rectus Femoris", "Core"],
    setup: "Hold a light support for balance with heels slightly elevated.",
    execution: [
      { phase: "Lean", instruction: "Keep hips extended as knees travel forward and torso leans back smoothly." }
    ]
  },
  "Seated Straddle Leg Lifts": {
    engagement: ["Hip Flexors", "Adductors", "Lower Abs"],
    setup: "Sit upright with legs spread wide in a straddle and hands supporting in front.",
    execution: [
      { phase: "Lift", instruction: "Lift one or both legs off the floor and lower under control." }
    ]
  },
  "RKC Plank": {
    engagement: ["Rectus Abdominis", "Glutes", "Quads", "Lats"],
    setup: "Set up in a forearm plank with elbows packed.",
    execution: [
      { phase: "Tension", instruction: "Pull elbows toward toes while squeezing glutes and quads maximally for short intervals." }
    ]
  }
};

export function normalizeExerciseGuideKey(name) {
  if (typeof name !== "string") return "";
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

const NORMALIZED_GUIDE_MAP = new Map(
  Object.entries(EXERCISE_GUIDES).map(([key, value]) => [
    normalizeExerciseGuideKey(key),
    value
  ])
);

export function getExerciseGuide(exerciseName) {
  if (!exerciseName) return null;
  if (Object.prototype.hasOwnProperty.call(EXERCISE_GUIDES, exerciseName)) {
    return EXERCISE_GUIDES[exerciseName];
  }
  return NORMALIZED_GUIDE_MAP.get(normalizeExerciseGuideKey(exerciseName)) || null;
}

export function findExerciseGuideKey(exerciseName) {
  if (!exerciseName) return null;
  if (Object.prototype.hasOwnProperty.call(EXERCISE_GUIDES, exerciseName)) {
    return exerciseName;
  }
  const normalizedTarget = normalizeExerciseGuideKey(exerciseName);
  return (
    Object.keys(EXERCISE_GUIDES).find(
      (key) => normalizeExerciseGuideKey(key) === normalizedTarget
    ) || null
  );
}
