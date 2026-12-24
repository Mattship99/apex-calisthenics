export const MASTER_PATHWAYS = [
  {
    id: 'inversion-master',
    title: 'Inversion & Overhead Master',
    category: 'Advanced',
    description: 'Master handstands, wrist conditioning, pressing mechanics, and freestanding balance.',
    badge: 'Inversion Master',
    searchAliases: ['overhead press', 'vertical push', 'handstand push-up', 'hspu', 'pike push-up', 'dip', 'dips', 'parallel bar dips'],
    levels1to5Title: 'Phase 1: Handstand Foundations',
    levels6to10Title: 'Phase 2: Vertical Pressing & HSPU',
    levels1to5: [
      { level: 1, name: 'Wrist Conditioning', target: '3 x 30s', cues: ['Keep palms flat', 'Distribute weight evenly across fingers'], pitfalls: ['Wrists lifting off ground'], primaryMuscles: ['Wrist Flexors', 'Forearms'], animationType: 'hollow_body', isIsometric: true, defaultRest: 90, pillar: 'Vertical Push', searchAliases: ['wrist prep', 'pressing prep'] },
      { level: 2, name: 'Hollow Body Holds', target: '3 x 45s', cues: ['Press lower back flat into floor', 'Squeeze glutes'], pitfalls: ['Arching lower back'], primaryMuscles: ['Core', 'Abs'], animationType: 'hollow_body', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Push'] },
      { level: 3, name: 'Frog Stand', target: '3 x 20s Hold', cues: ['Grip ground wide', 'Lean shoulders past wrists'], pitfalls: ['Looking backward'], primaryMuscles: ['Triceps', 'Wrists'], animationType: 'crow_pose', isIsometric: true, defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], searchAliases: ['tricep support', 'dip support'] },
      { level: 4, name: 'Chest-to-Wall Handstand Hold', target: '3 x 30s Hold', cues: ['Shrug shoulders into ears', 'Tuck chin slightly'], pitfalls: ['Banana arch'], primaryMuscles: ['Shoulders', 'Upper Back'], animationType: 'hs_wall', isIsometric: true, defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], searchAliases: ['overhead hold', 'vertical press'] },
      { level: 5, name: 'Freestanding Kick-Up Practice', target: '10 Attempts', cues: ['Lunge kick-up entry', 'Locked arms'], pitfalls: ['Bending elbows'], primaryMuscles: ['Full Body', 'Shoulders'], animationType: 'hs_freestanding', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'] }
    ],
    levels6to10: [
      { level: 6, name: 'Pike Push-Ups on Floor', target: '3 x 12 Reps', cues: ['Stack hips over shoulders', 'Lower head forward of hands'], pitfalls: ['Flaring elbows wide'], primaryMuscles: ['Anterior Deltoids', 'Triceps'], defaultRest: 90, pillar: 'Vertical Push', searchAliases: ['pike press', 'overhead press', 'dip alternative'] },
      { level: 7, name: 'Elevated Feet Pike Push-Ups', target: '3 x 10 Reps', cues: ['Keep torso vertical', 'Controlled descent'], pitfalls: ['Sagging hips'], primaryMuscles: ['Shoulders', 'Upper Chest'], defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], searchAliases: ['elevated pike press', 'vertical dip alternative'] },
      { level: 8, name: 'Wall-Supported Eccentric HSPU', target: '3 x 5 Reps (4s descent)', cues: ['4 second slow negative', 'Touch head to floor softly'], pitfalls: ['Dropping fast at bottom'], primaryMuscles: ['Shoulders', 'Triceps'], defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], searchAliases: ['hspu eccentric', 'vertical press'] },
      { level: 9, name: 'Strict Wall Handstand Push-Ups', target: '3 x 6 Reps', cues: ['Press straight up without kicking wall'], pitfalls: ['Using leg momentum'], primaryMuscles: ['Shoulder Girdle', 'Triceps'], defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], searchAliases: ['wall hspu', 'overhead pressing'] },
      { level: 10, name: 'Freestanding Handstand Push-Ups', target: '3 x 3 Reps', cues: ['Maintain tight core balance throughout press'], pitfalls: ['Losing balance at lockout'], primaryMuscles: ['Elite Shoulder & Core Chain'], defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], searchAliases: ['freestanding hspu', 'elite vertical press'] }
    ]
  },
  {
    id: 'dragon-flag',
    title: 'Dragon Flag Progression',
    category: 'Elite',
    description: 'Build ultimate anterior core strength and straight-body leverage.',
    badge: 'Elite Core',
    levels1to5Title: 'Core & Lever Foundations',
    levels6to10Title: 'Phase 2: Full Leverage Mastery',
    levels1to5: [
      { level: 1, name: 'Reverse Crunches', target: '3 x 12 Reps', cues: ['Control lower back on mat'], pitfalls: ['Dropping legs too fast'], primaryMuscles: ['Lower Abs'], animationType: 'seated_pike_compression', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'] },
      { level: 2, name: 'Hanging Leg Raises', target: '3 x 10 Reps', cues: ['Dead hang start', 'Raise toes to bar'], pitfalls: ['Kipping momentum'], primaryMuscles: ['Abs', 'Hip Flexors'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull'] },
      { level: 3, name: 'Tuck Dragon Flag Raises', target: '3 x 8 Reps', cues: ['Keep knees tucked to chest'], pitfalls: ['Bending arms'], primaryMuscles: ['Rectus Abdominis'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull', 'Leg Power'] },
      { level: 4, name: 'Full Dragon Flag Negatives', target: '3 x 5 Reps (5s descent)', cues: ['Rigid straight body line', '5 second lower'], pitfalls: ['Hips breaking at waist'], primaryMuscles: ['Full Core', 'Lats'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull', 'Leg Power'] },
      { level: 5, name: 'Full Straight-Body Dragon Flag', target: '3 x 5 Reps', cues: ['Pivoting only on upper back/shoulders'], pitfalls: ['Arching back'], primaryMuscles: ['Elite Core & Posterior Chain'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull', 'Leg Power'] }
    ],
    levels6to10: [
      { level: 6, name: 'Weighted Dragon Flag Negatives', target: '3 x 3 Reps', cues: ['Hold ankle weight or plate'], pitfalls: ['Losing spinal rigidity'], primaryMuscles: ['Advanced Core'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull', 'Leg Power'] },
      { level: 7, name: 'Straddle Dragon Flag Hold', target: '3 x 15s Hold', cues: ['Open legs wide to reduce leverage'], pitfalls: ['Knees bending'], primaryMuscles: ['Obliques & Abdominals'], isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'] },
      { level: 8, name: 'Single-Leg Dragon Flag Lowers', target: '3 x 4 Reps / Leg', cues: ['Extend one leg, tuck other'], pitfalls: ['Asymmetric torso rotation'], primaryMuscles: ['Unilateral Core Chain'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'] },
      { level: 9, name: 'Dragon Flag Flutter Kicks', target: '3 x 30s', cues: ['Maintain rigid horizontal hover'], pitfalls: ['Bouncing hips'], primaryMuscles: ['Deep Transverse Abdominis'], isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'] },
      { level: 10, name: 'Straddle-to-Full Press Dragon Flag', target: '3 x 3 Reps', cues: ['Zero momentum ascent & descent'], pitfalls: ['Crashing down on neck'], primaryMuscles: ['Supreme Calisthenics Core'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power', 'Vertical Pull'] }
    ]
  },
  {
    id: 'one_arm_pushup',
    title: 'One-Arm Push-Up Pathway',
    category: 'Advanced',
    description: 'Master unilateral horizontal pressing, intense rotational core anti-extension, and single-arm lockout.',
    badge: 'Unilateral Press',
    isBranch: true,
    parentTrackId: 'pushing',
    requiredParentLevel: 5,
    searchAliases: ['pushup', 'push-ups', 'pressing', 'horizontal push', 'chest press', 'tricep press', 'dip carryover'],
    levels1to5: [
      { level: 1, name: 'Incline One-Arm Push-Ups', target: '3 x 10 Clean Reps / Arm', primaryMuscles: ['Chest', 'Anterior Deltoid', 'Core Obliques'], cues: ['Place working hand on elevated bench or bar', 'Feet set wide (tripod base)'], pitfalls: ['Twisting hips open', 'Flaring elbow'], animationType: 'one_arm_pushup', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], searchAliases: ['incline press', 'single arm press'] },
      { level: 2, name: 'Archer Push-Ups', target: '3 x 8 Reps / Arm', primaryMuscles: ['Chest', 'Triceps', 'Serratus'], cues: ['Lower toward working arm', 'Assist arm straight'], pitfalls: ['Bending assist arm', 'Dropping hips'], animationType: 'pushup_archer', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], searchAliases: ['archer press', 'unilateral push'] },
      { level: 3, name: 'Assisted One-Arm Push-Ups', target: '3 x 6 Reps / Arm', primaryMuscles: ['Chest', 'Triceps', 'Core'], cues: ['Assist hand on ball 12 inches to side', 'Working arm bears 85% load'], pitfalls: ['Pushing with assist hand'], animationType: 'one_arm_pushup', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'] },
      { level: 4, name: 'One-Arm Push-Up Negatives', target: '3 x 4 Reps / Arm', primaryMuscles: ['Chest', 'Anterior Deltoid'], cues: ['Control descent for 4 slow seconds'], pitfalls: ['Plummeting at bottom', 'Hips sagging'], animationType: 'one_arm_pushup', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'] },
      { level: 5, name: 'Freestanding One-Arm Push-Up', target: '3 x 3 Clean Reps / Arm', primaryMuscles: ['Unilateral Pectoral Chain', 'Deep Core'], cues: ['Single hand under chest', 'Drive through working palm'], pitfalls: ['Extreme hip twisting', 'Incomplete lockout'], animationType: 'one_arm_pushup', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'] }
    ]
  },
  {
    id: 'planche_pushup',
    title: 'Planche Push-Up Pathway',
    category: 'Elite',
    description: 'Develop forward lean leverage, straight-arm scapular protraction, and full planche pressing strength.',
    badge: 'Planche Press',
    isBranch: true,
    parentTrackId: 'pushing',
    requiredParentLevel: 5,
    searchAliases: ['planche', 'pppu', 'pseudo planche push-ups', 'straight arm press', 'horizontal push'],
    levels1to5: [
      { level: 1, name: 'Planche Lean Hold', target: '3 x 20s Hold', primaryMuscles: ['Anterior Delts', 'Serratus'], cues: ['Hands turned slightly out', 'Shift shoulders ahead of wrists'], pitfalls: ['Hips piking up', 'Unlocked elbows'], animationType: 'pushup_pppu', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'] },
      { level: 2, name: 'Pseudo Planche Push-Ups', target: '3 x 8 Reps', primaryMuscles: ['Anterior Delts', 'Upper Chest'], cues: ['Hands turned outward', 'Lean shoulders forward past wrists'], pitfalls: ['Losing lean during descent'], animationType: 'pushup_pppu', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], searchAliases: ['lean press', 'dip lean', 'planche press'] },
      { level: 3, name: 'Tuck Planche Push-Ups', target: '3 x 6 Reps', primaryMuscles: ['Shoulders', 'Chest', 'Core'], cues: ['Knees tucked tightly to chest', 'Maintain protraction'], pitfalls: ['Dropping hips below shoulders'], animationType: 'pushup_pppu', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'] },
      { level: 4, name: 'Adv Tuck Planche Push-Ups', target: '3 x 5 Reps', primaryMuscles: ['Anterior Delts', 'Triceps'], cues: ['Flatten back parallel to floor', 'Controlled press'], pitfalls: ['Shortening range of motion'], animationType: 'pushup_pppu', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'] },
      { level: 5, name: 'Straddle Planche Push-Ups', target: '3 x 3 Reps', primaryMuscles: ['Full Pressing Chain', 'Core'], cues: ['Spread legs wide for balance', 'Lock out at top'], pitfalls: ['Losing protraction at bottom'], animationType: 'pushup_pppu', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'] }
    ]
  },
  {
    id: 'pulling',
    title: 'Strict Pull-Up Masterclass',
    category: 'Intermediate',
    description: 'Build vertical pulling strength from foundational hangs to advanced L-sit & weighted reps.',
    badge: 'Pulling Power',
    levels1to5: [
      { level: 1, name: 'Dead Hangs', target: '3 x 45s Hang', primaryMuscles: ['Forearms', 'Lats'], cues: ['Active shoulders down and back', 'Full grip'], pitfalls: ['Shrugging shoulders', 'Bending elbows'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Vertical Pull' },
      { level: 2, name: 'Scapular Pulls', target: '3 x 12 Reps', primaryMuscles: ['Lower Traps', 'Lats'], cues: ['Keep arms locked', 'Depress shoulder blades'], pitfalls: ['Bending elbows'], animationType: 'scapular_pull', defaultRest: 90, pillar: 'Vertical Pull' },
      { level: 3, name: 'Australian Inverted Rows', target: '3 x 12 Reps', primaryMuscles: ['Rhomboids', 'Mid Traps', 'Biceps'], cues: ['Rigid straight plank', 'Pull chest to bar'], pitfalls: ['Sagging hips', 'Half reps'], animationType: 'inverted_row', defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Vertical Pull'] },
      { level: 4, name: 'Eccentric Pull-Up Negatives', target: '3 x 5 Reps (5s descent)', primaryMuscles: ['Lats', 'Brachialis'], cues: ['Chin over bar', 'Control descent evenly'], pitfalls: ['Dropping quickly', 'No dead hang'], animationType: 'pullup_negative', defaultRest: 90, pillar: 'Vertical Pull' },
      { level: 5, name: 'Strict Dead-Stop Pull-Ups', target: '3 x 8 Clean Reps', primaryMuscles: ['Lats', 'Biceps', 'Rear Delts'], cues: ['Dead stop at bottom', 'Drive elbows toward hips'], pitfalls: ['Kipping or swinging legs'], animationType: 'strict_pullup', defaultRest: 90, pillar: 'Vertical Pull' }
    ]
  },
  {
    id: 'pushing',
    title: 'Push-Up & Pushing Variations',
    category: 'Beginner',
    description: 'Master horizontal pressing mechanics, core tension, and scapular protraction.',
    badge: 'Push Strength',
    isTrunk: true,
    branchIds: ['one_arm_pushup', 'planche_pushup'],
    searchAliases: ['push', 'pushups', 'pressing', 'chest', 'triceps', 'dip', 'dips', 'parallel bar dips', 'bar dips'],
    levels1to5: [
      { level: 1, name: 'Incline Push-Ups', target: '3 x 15 Reps', primaryMuscles: ['Pectorals', 'Anterior Delts'], cues: ['Posterior Pelvic Tilt', 'Protract scaps at top'], pitfalls: ['Flaring elbows', 'Sagging lower back'], animationType: 'pushup_standard', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], searchAliases: ['incline push-ups', 'pressing foundation'] },
      { level: 2, name: 'Strict Standard Push-Ups', target: '3 x 20 Crisp Reps', primaryMuscles: ['Chest', 'Triceps', 'Core'], cues: ['Chest 1 inch off floor', 'Lock elbows at top'], pitfalls: ['Worming off floor', 'Incomplete lockout'], animationType: 'pushup_standard', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], searchAliases: ['push-ups', 'chest press', 'dip prep'] },
      { level: 3, name: 'Diamond Push-Ups', target: '3 x 12 Reps', primaryMuscles: ['Triceps Brachii', 'Inner Chest'], cues: ['Index fingers and thumbs touching', 'Elbows tucked'], pitfalls: ['Elbow flared outward'], animationType: 'pushup_diamond', defaultRest: 90, pillar: 'Horizontal Push', searchAliases: ['tricep dips alternative', 'close grip press', 'dips carryover'] },
      { level: 4, name: 'Decline Push-Ups', target: '3 x 10 Reps', primaryMuscles: ['Upper Chest', 'Anterior Delts'], cues: ['Elevate feet on bench or box', 'Maintain rigid plank'], pitfalls: ['Sagging lumbar spine'], animationType: 'pushup_archer', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], searchAliases: ['decline press', 'weighted push carryover'] },
      { level: 5, name: 'Pseudo Planche Push-Ups', target: '3 x 8 Reps', primaryMuscles: ['Anterior Delts', 'Upper Chest'], cues: ['Hands turned outward', 'Lean shoulders forward past wrists'], pitfalls: ['Losing lean during descent'], animationType: 'pushup_pppu', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], searchAliases: ['lean press', 'dip lean', 'planche press'] }
    ]
  },
  {
    id: 'dragon_squat',
    title: 'Dragon Squat Masterclass',
    category: 'Advanced',
    description: 'Master the ultimate single-leg squat: thread non-working leg behind & out sideways.',
    badge: 'Elite Leg Skill',
    levels1to5: [
      { level: 1, name: 'Deep Curtsy Squats', target: '3 x 12 Reps / Leg', primaryMuscles: ['Glute Medius', 'Quads'], cues: ['Step rear foot diagonally back', 'Keep front heel glued to floor'], pitfalls: ['Collapsing front knee inward'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'] },
      { level: 2, name: 'Elevated Shrimp Squats', target: '3 x 8 Reps / Leg', primaryMuscles: ['Quads', 'Glutes'], cues: ['Hold rear ankle behind back', 'Descend until rear knee touches floor'], pitfalls: ['Plummeting onto hard floor'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'] },
      { level: 3, name: 'Assisted Dragon Squat', target: '3 x 6 Reps / Leg', primaryMuscles: ['Hip Rotators', 'Ankles'], cues: ['Hold pole for light balance', 'Sweep leg out laterally'], pitfalls: ['Pulling heavily with arms'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'] },
      { level: 4, name: 'Box Dragon Squat Negatives', target: '3 x 5 Reps / Leg', primaryMuscles: ['Quads', 'Glute Max'], cues: ['Stand on low box', 'Control descent for 4 seconds'], pitfalls: ['Dropping too fast at bottom'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'] },
      { level: 5, name: 'Freestanding Dragon Squat', target: '3 x 3 Clean Reps / Leg', primaryMuscles: ['Full Lower Body Chain', 'Core'], cues: ['Unassisted deep single-leg squat', 'Torso dips parallel to floor'], pitfalls: ['Working heel popping up'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'] }
    ]
  },
  {
    id: 'pistol_squat',
    title: 'Single-Leg Pistol Squat Track',
    category: 'Intermediate',
    description: 'Master knee resilience, single-leg power, and ankle mobility from air squats to full pistols.',
    badge: 'Leg Mastery',
    levels1to5: [
      { level: 1, name: 'Bodyweight Air Squats', target: '3 x 20 Reps', primaryMuscles: ['Quads', 'Glutes', 'Calves'], cues: ['Knees tracking over toes', 'Hips below knee crease'], pitfalls: ['Heels lifting', 'Knees caving'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power' },
      { level: 2, name: 'Single-Leg Step-Downs', target: '3 x 10 Reps / Leg', primaryMuscles: ['VMO', 'Glute Medius'], cues: ['Lower trailing leg slowly', 'Touch heel softly to floor'], pitfalls: ['Plummeting down quickly'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power' },
      { level: 3, name: 'Box Pistol Squats', target: '3 x 8 Reps / Leg', primaryMuscles: ['Quads', 'Hip Flexors'], cues: ['Extend non-working leg out front', 'Lower hips gently to seat'], pitfalls: ['Bouncing off bench'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'] },
      { level: 4, name: 'Counter-Weighted Pistol Squats', target: '3 x 6 Reps / Leg', primaryMuscles: ['Quads', 'Ankle Mobility'], cues: ['Hold weight in front as counter-balance', 'Sit deep into full flexion'], pitfalls: ['Rounding lower back excessively'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'] },
      { level: 5, name: 'Freestanding Pistol Squat', target: '3 x 5 Reps / Leg', primaryMuscles: ['Quads', 'Full Leg Chain'], cues: ['Unassisted deep squat', 'Drive up through mid-foot and heel'], pitfalls: ['Heel coming off ground', 'Losing balance'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'] }
    ]
  },
  {
    id: 'muscle_up',
    title: 'Bar Muscle-Up Pathway',
    category: 'Advanced',
    description: 'Transition from pulling strength to explosive upper body turnover over the bar.',
    badge: 'Explosive Power',
    searchAliases: ['dip', 'dips', 'parallel bar dips', 'straight bar dips', 'bar dips', 'pressing', 'vertical push', 'tricep dips', 'chest dips'],
    levels1to5: [
      { level: 1, name: 'Chest-To-Bar Pull-Ups', target: '3 x 8 Explosive Reps', primaryMuscles: ['Lats', 'Upper Back'], cues: ['Pull past chin to touch chest to bar'], pitfalls: ['Pulling only to chin level'], animationType: 'strict_pullup', defaultRest: 90, pillar: 'Vertical Pull' },
      { level: 2, name: 'Straight Bar Dips', target: '3 x 10 Full Lockout Reps', primaryMuscles: ['Triceps', 'Lower Chest'], cues: ['Lean shoulders forward over bar', 'Touch stomach to bar'], pitfalls: ['Incomplete lockout at top'], animationType: 'pushup_standard', defaultRest: 90, pillar: 'Vertical Push', searchAliases: ['dip', 'dips', 'parallel bar dips', 'straight bar dips', 'bar dips'] },
      { level: 3, name: 'Kipping Cast Drills', target: '3 x 5 Transitions', primaryMuscles: ['Core', 'Hip Flexors'], cues: ['Cast outward into arch', 'Drive knees up & pull bar down'], pitfalls: ['Pulling straight up'], animationType: 'muscle_up', defaultRest: 90, pillar: 'Vertical Pull', secondaryPillars: ['Core'] },
      { level: 4, name: 'Band-Assisted Bar Muscle-Up', target: '3 x 5 Reps', primaryMuscles: ['Full Upper Body Chain'], cues: ['Loop resistance band around foot', 'Lean chest forward instantly'], pitfalls: ['Chicken-winging over bar'], animationType: 'muscle_up', defaultRest: 90, pillar: 'Vertical Pull', secondaryPillars: ['Vertical Push'], searchAliases: ['dip transition', 'bar press'] },
      { level: 5, name: 'Strict Bar Muscle-Up', target: '3 x 3 Strict Reps', primaryMuscles: ['Lats', 'Chest', 'Triceps'], cues: ['Explosive pull to chest', 'Rapid forward wrist flip'], pitfalls: ['Uneven arm transition', 'Kicking legs wildly'], animationType: 'muscle_up', defaultRest: 90, pillar: 'Vertical Pull', secondaryPillars: ['Vertical Push', 'Core'], searchAliases: ['dips lockout', 'overhead transition'] }
    ]
  },
  {
    id: 'lsit_core',
    title: 'L-Sit & Compression Core',
    category: 'Intermediate',
    description: 'Master hip flexor compression, active rectus abdominis strength, and straight-arm support.',
    badge: 'Core Tension',
    searchAliases: ['dip support', 'parallettes', 'parallel bars', 'support hold', 'tricep press'],
    levels1to5: [
      { level: 1, name: 'Seated Pike Compression Lifts', target: '3 x 15 Reps', primaryMuscles: ['Hip Flexors', 'Lower Abs'], cues: ['Place hands by knees', 'Lift heels off floor'], pitfalls: ['Leaning backward'], animationType: 'seated_pike_compression', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'] },
      { level: 2, name: 'Tuck L-Sit Hold', target: '3 x 20s Hold', primaryMuscles: ['Abs', 'Triceps', 'Serratus'], cues: ['Push hands into floor to depress shoulders', 'Pull knees to chest'], pitfalls: ['Shoulders shrugging into ears'], animationType: 'lsit_support', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Push'], searchAliases: ['dip bar support', 'tricep support hold'] },
      { level: 3, name: 'Single-Leg Extended L-Sit', target: '3 x 15s Hold / Leg', primaryMuscles: ['Hip Flexors', 'Quads'], cues: ['Extend one leg straight', 'Lock elbows'], pitfalls: ['Extended leg dipping'], animationType: 'lsit_support', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power', 'Vertical Push'] },
      { level: 4, name: 'Freestanding L-Sit Hold', target: '3 x 15s Hold', primaryMuscles: ['Rectus Abdominis', 'Quads'], cues: ['Both legs extended parallel to ground', 'Push ground away'], pitfalls: ['Legs sagging toward floor'], animationType: 'lsit_support', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power', 'Vertical Push'], searchAliases: ['parallel bar hold', 'straight arm support'] },
      { level: 5, name: 'V-Sit Compression Hold', target: '3 x 10s Hold', primaryMuscles: ['Upper/Lower Abs', 'Hip Flexors'], cues: ['Drive feet upward past 90 degrees', 'Intense core compression'], pitfalls: ['Bending knees'], animationType: 'vsit_compression', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power', 'Vertical Push'] }
    ]
  }
];

export const MOBILITY_RECOVERY_MODULE = [
  {
    id: 'shoulder-bulletproofing',
    title: 'Shoulder & Rotator Health',
    category: 'Recovery & Mobility',
    exercises: [
      { name: 'Band Dislocates', target: '3 x 15 Reps', focus: 'Thoracic & Scapular Range', defaultRest: 90 },
      { name: 'Face Pulls', target: '3 x 15 Reps', focus: 'External Rotators & Posture', defaultRest: 90 },
      { name: 'Y-W-T Raises', target: '3 x 10 Reps each', focus: 'Lower Traps & Stability', defaultRest: 90 }
    ]
  },
  {
    id: 'elbow-tendon-care',
    title: 'Elbow & Tendon Conditioning',
    category: 'Recovery & Mobility',
    exercises: [
      { name: 'Straight-Arm Scapular Hangs', target: '3 x 30s', focus: 'Tendon Load Adaptation', isIsometric: true, defaultRest: 90 },
      { name: 'Reverse Wrist Curls', target: '3 x 15 Reps', focus: 'Forearm Extensor Strength', defaultRest: 90 }
    ]
  },
  {
    id: 'spine-decompression',
    title: 'Spinal Decompression & Core Release',
    category: 'Recovery & Mobility',
    exercises: [
      { name: 'Dead Hangs', target: '3 x 45s', focus: 'Lat & Spinal Decompression', isIsometric: true, defaultRest: 90 },
      { name: 'Cat-Cow Flow', target: '2 Minutes', focus: 'Thoracic Mobility', defaultRest: 90 }
    ]
  }
];

export const DEFAULT_CIRCUITS = [
  {
    id: 'def_cindy',
    name: 'The "Cindy" (20m AMRAP)',
    type: 'amrap',
    duration: 20 * 60,
    restDuration: 60,
    items: [
      { name: '5 Pull-ups', completed: false, target: '5 Reps', defaultRest: 60 },
      { name: '10 Push-ups', completed: false, target: '10 Reps', defaultRest: 60 },
      { name: '15 Air Squats', completed: false, target: '15 Reps', defaultRest: 60 }
    ]
  },
  {
    id: 'def_spiderman',
    name: 'The "Spider-Man Ladder"',
    type: 'ladder',
    restDuration: 60,
    items: [
      { name: 'Pull-ups', completed: false, target: 'Ladder Reps', defaultRest: 60 },
      { name: 'Dips', completed: false, target: 'Ladder Reps', defaultRest: 60 },
      { name: 'Push-ups', completed: false, target: 'Ladder Reps', defaultRest: 60 },
      { name: 'Sit-ups', completed: false, target: 'Ladder Reps', defaultRest: 60 },
      { name: 'Air Squats', completed: false, target: 'Ladder Reps', defaultRest: 60 }
    ]
  },
  {
    id: 'def_murph',
    name: 'The "Murph" Hero WOD',
    type: 'stopwatch',
    restDuration: 90,
    items: [
      { name: '1-Mile Run', completed: false, target: 'Distance', defaultRest: 90 },
      { name: '100 Pull-ups', completed: false, target: '100 Reps', defaultRest: 90 },
      { name: '200 Push-ups', completed: false, target: '200 Reps', defaultRest: 90 },
      { name: '300 Air Squats', completed: false, target: '300 Reps', defaultRest: 90 },
      { name: '1-Mile Run', completed: false, target: 'Distance', defaultRest: 90 }
    ]
  },
  {
    id: 'def_atw',
    name: '"Around the World" Circuit',
    type: 'open',
    restDuration: 90,
    items: [
      { name: '5 Pull-ups', completed: false, target: '5 Reps', defaultRest: 90 },
      { name: '10 Dips', completed: false, target: '10 Reps', defaultRest: 90 },
      { name: '15 Push-ups', completed: false, target: '15 Reps', defaultRest: 90 },
      { name: '20 Chin-ups', completed: false, target: '20 Reps', defaultRest: 90 }
    ]
  },
  {
    id: 'def_hfk',
    name: 'The "Hannibal for King" Circuit',
    type: 'open',
    restDuration: 60,
    items: [
      { name: '10-15 Close-grip Pull-ups', completed: false, target: '10-15 Reps', defaultRest: 60 },
      { name: '20 Dips', completed: false, target: '20 Reps', defaultRest: 60 },
      { name: '20 Diamond Push-ups', completed: false, target: '20 Reps', defaultRest: 60 },
      { name: '15 Hanging Leg Raises', completed: false, target: '15 Reps', defaultRest: 60 }
    ]
  }
];

export const LADDER_RUNGS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

export const PILLAR_MAPPINGS = {
  'Vertical Pull': ['pulling', 'muscle_up'],
  'Horizontal Pull': ['pulling', 'dragon-flag'],
  'Vertical Push': ['inversion-master', 'muscle_up', 'lsit_core'],
  'Horizontal Push': ['pushing', 'one_arm_pushup', 'planche_pushup'],
  'Leg Power': ['dragon_squat', 'pistol_squat', 'lsit_core', 'dragon-flag'],
  'Core': ['dragon-flag', 'lsit_core', 'inversion-master', 'one_arm_pushup', 'dragon_squat']
};

export const VOLUME_CATEGORIES = {
  Push: ['pushing', 'one_arm_pushup', 'planche_pushup'],
  Pull: ['pulling', 'muscle_up'],
  Core: ['dragon-flag', 'lsit_core'],
  Legs: ['dragon_squat', 'pistol_squat'],
  Balance: ['inversion-master']
};

export const TENDON_INTENSIVE_MOVEMENTS = [
  'Wall-Supported Eccentric HSPU',
  'Full Dragon Flag Negatives',
  'One-Arm Push-Up Negatives',
  'Freestanding One-Arm Push-Up',
  'Eccentric Pull-Up Negatives',
  'Pseudo Planche Push-Ups',
  'Tuck Planche Push-Ups',
  'Adv Tuck Planche Push-Ups',
  'Straddle Planche Push-Ups',
  'Straight Bar Dips',
  'Strict Bar Muscle-Up',
  'Box Dragon Squat Negatives',
  'Freestanding L-Sit Hold',
  'V-Sit Compression Hold'
];
