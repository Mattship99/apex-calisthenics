export const MASTER_PATHWAYS = [
  {
    id: 'pushing',
    title: 'Push-Up & Pushing Variations',
    category: 'Beginner',
    description: 'Master horizontal pressing mechanics, core tension, and scapular protraction.',
    badge: 'Push Strength',
    isTrunk: true,
    branchIds: ['one_arm_pushup', 'planche_pushup', 'planche_elite'],
    searchAliases: ['push', 'pushups', 'pressing', 'chest', 'triceps'],
    levels1to5: [
      { level: 1, name: 'Incline Push-Ups', target: '3 x 15 Reps', primaryMuscles: ['Pectorals', 'Anterior Delts'], cues: ['Posterior Pelvic Tilt', 'Protract scaps at top'], pitfalls: ['Flaring elbows', 'Sagging lower back'], animationType: 'pushup_standard', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'], searchAliases: ['incline push-ups', 'pressing foundation'] },
      { level: 2, name: 'Strict Standard Push-Ups', target: '3 x 20 Crisp Reps', primaryMuscles: ['Chest', 'Triceps', 'Core'], cues: ['Chest 1 inch off floor', 'Lock elbows at top'], pitfalls: ['Worming off floor', 'Incomplete lockout'], animationType: 'pushup_standard', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor'], searchAliases: ['push-ups', 'chest press'] },
      { level: 3, name: 'Diamond Push-Ups', target: '3 x 12 Reps', primaryMuscles: ['Triceps Brachii', 'Inner Chest'], cues: ['Index fingers and thumbs touching', 'Elbows tucked'], pitfalls: ['Elbow flared outward'], animationType: 'pushup_diamond', defaultRest: 90, pillar: 'Horizontal Push', isStraightArm: false, usesGrip: false, equipment: ['Floor'], searchAliases: ['close grip press', 'tricep pushups'] },
      { level: 4, name: 'Decline Push-Ups', target: '3 x 10 Reps', primaryMuscles: ['Upper Chest', 'Anterior Delts'], cues: ['Elevate feet on bench or box', 'Maintain rigid plank'], pitfalls: ['Sagging lumbar spine'], animationType: 'pushup_archer', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'], searchAliases: ['decline press', 'weighted push carryover'] },
      { level: 5, name: 'Pseudo Planche Push-Ups', target: '3 x 8 Reps', primaryMuscles: ['Anterior Delts', 'Upper Chest'], cues: ['Hands turned outward', 'Lean shoulders forward past wrists'], pitfalls: ['Losing lean during descent'], animationType: 'pushup_pppu', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor / Parallettes'], searchAliases: ['lean press', 'planche press'] }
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
    searchAliases: ['pushup', 'push-ups', 'pressing', 'horizontal push', 'chest press', 'tricep press'],
    levels1to5: [
      { level: 1, name: 'Incline One-Arm Push-Ups', target: '3 x 10 Clean Reps / Arm', primaryMuscles: ['Chest', 'Anterior Deltoid', 'Core Obliques'], cues: ['Place working hand on elevated bench or bar', 'Feet set wide (tripod base)'], pitfalls: ['Twisting hips open', 'Flaring elbow'], animationType: 'one_arm_pushup', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'], searchAliases: ['incline press', 'single arm press'] },
      { level: 2, name: 'Archer Push-Ups', target: '3 x 8 Reps / Arm', primaryMuscles: ['Chest', 'Triceps', 'Serratus'], cues: ['Lower toward working arm', 'Assist arm straight'], pitfalls: ['Bending assist arm', 'Dropping hips'], animationType: 'pushup_archer', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor'], searchAliases: ['archer press', 'unilateral push'] },
      { level: 3, name: 'Band-Assisted One-Arm Push-Up', target: '3 x 6 Reps / Arm', primaryMuscles: ['Chest', 'Triceps', 'Core'], cues: ['Anchor resistance band overhead for light assist', 'Working arm bears primary load'], pitfalls: ['Relying on band bounce'], animationType: 'one_arm_pushup', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Resistance Band'] },
      { level: 4, name: 'One-Arm Push-Up Negatives', target: '3 x 4 Reps / Arm', primaryMuscles: ['Chest', 'Anterior Deltoid'], cues: ['Control descent for 4 slow seconds'], pitfalls: ['Plummeting at bottom', 'Hips sagging'], animationType: 'one_arm_pushup', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 5, name: 'Freestanding One-Arm Push-Up', target: '3 x 3 Clean Reps / Arm', primaryMuscles: ['Unilateral Pectoral Chain', 'Deep Core'], cues: ['Single hand under chest', 'Drive through working palm'], pitfalls: ['Extreme hip twisting', 'Incomplete lockout'], animationType: 'one_arm_pushup', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor'] }
    ]
  },
  {
    id: 'planche_pushup',
    title: 'Planche Push-Up Pathway',
    category: 'Elite',
    description: 'Develop forward lean leverage, straight-arm scapular protraction, and planche pressing strength.',
    badge: 'Planche Press',
    isBranch: true,
    parentTrackId: 'pushing',
    requiredParentLevel: 5,
    searchAliases: ['planche', 'pppu', 'pseudo planche push-ups', 'straight arm press', 'horizontal push', 'frog stand', 'crow pose'],
    levels1to5: [
      { level: 1, name: 'Planche Leans', target: '3 x 20s Hold', primaryMuscles: ['Anterior Delts', 'Serratus'], cues: ['Hands turned slightly out', 'Shift shoulders ahead of wrists'], pitfalls: ['Hips piking up', 'Unlocked elbows'], animationType: 'pushup_pppu', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: false, equipment: ['Floor / Parallettes'] },
      { level: 2, name: 'Frog Stand', target: '3 x 20s Hold', primaryMuscles: ['Anterior Delts', 'Triceps', 'Wrists'], cues: ['Grip floor wide', 'Lean shoulders past wrists'], pitfalls: ['Looking backward'], animationType: 'crow_pose', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 3, name: 'Tuck Planche Hold', target: '3 x 15s Hold', primaryMuscles: ['Anterior Delts', 'Chest', 'Core'], cues: ['Knees tucked tightly to chest', 'Maintain full protraction'], pitfalls: ['Dropping hips below shoulders'], animationType: 'pushup_pppu', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: false, equipment: ['Parallettes / Rings'] },
      { level: 4, name: 'Tuck Planche Push-Ups', target: '3 x 6 Reps', primaryMuscles: ['Shoulders', 'Chest', 'Triceps'], cues: ['Keep knees tucked', 'Controlled press to lockout'], pitfalls: ['Losing forward lean'], animationType: 'pushup_pppu', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Parallettes / Rings'] },
      { level: 5, name: 'Advanced Tuck Planche Hold', target: '3 x 12s Hold', primaryMuscles: ['Anterior Delts', 'Core', 'Serratus'], cues: ['Flatten back parallel to floor', 'Lock elbows hard'], pitfalls: ['Piking hips'], animationType: 'pushup_pppu', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: false, equipment: ['Parallettes / Rings'] }
    ]
  },
  {
    id: 'planche_elite',
    title: 'Elite Planche Mastery',
    category: 'Elite',
    description: 'Advance from advanced tuck planche into straddle and full planche holds and presses.',
    badge: 'Elite Planche',
    isBranch: true,
    parentTrackId: 'planche_pushup',
    requiredParentLevel: 5,
    searchAliases: ['straddle planche', 'full planche', 'planche push-up'],
    levels1to5: [
      { level: 1, name: 'Advanced Tuck Planche Push-Ups', target: '3 x 5 Reps', primaryMuscles: ['Anterior Delts', 'Triceps'], cues: ['Flatten back parallel to floor', 'Controlled press'], pitfalls: ['Shortening range of motion'], animationType: 'pushup_pppu', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Parallettes / Rings'] },
      { level: 2, name: 'Straddle Planche Hold', target: '3 x 10s Hold', primaryMuscles: ['Anterior Delts', 'Core', 'Glutes'], cues: ['Spread legs wide for leverage', 'Lock elbows out'], pitfalls: ['Losing protraction'], animationType: 'pushup_pppu', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: false, equipment: ['Parallettes / Rings'] },
      { level: 3, name: 'Straddle Planche Push-Ups', target: '3 x 3 Reps', primaryMuscles: ['Full Pressing Chain', 'Core'], cues: ['Maintain straddle leverage', 'Full lockout at top'], pitfalls: ['Dropping chest onto floor'], animationType: 'pushup_pppu', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Parallettes / Rings'] },
      { level: 4, name: 'Full Planche Hold', target: '3 x 8s Hold', primaryMuscles: ['Anterior Delts', 'Full Core'], cues: ['Legs together and straight', 'Posterior pelvic tilt'], pitfalls: ['Arching lower back'], animationType: 'pushup_pppu', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: false, equipment: ['Parallettes / Rings'] },
      { level: 5, name: 'Full Planche Push-Up', target: '3 x 2 Reps', primaryMuscles: ['Supreme Pressing Chain', 'Core'], cues: ['Zero momentum', 'Strict full-body lockout'], pitfalls: ['Incomplete lockout'], animationType: 'pushup_pppu', defaultRest: 90, pillar: 'Horizontal Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Parallettes / Rings'] }
    ]
  },
  {
    id: 'pulling',
    title: 'Strict Pull-Up Masterclass',
    category: 'Intermediate',
    description: 'Build vertical pulling strength from foundational hangs to strict dead-stop reps.',
    badge: 'Pulling Power',
    isTrunk: true,
    branchIds: ['one_arm_pulling'],
    levels1to5: [
      { level: 1, name: 'Dead Hangs', target: '3 x 45s Hang', primaryMuscles: ['Forearms', 'Lats'], cues: ['Active shoulders down and back', 'Full grip'], pitfalls: ['Shrugging shoulders', 'Bending elbows'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Vertical Pull', isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 2, name: 'Scapular Pulls', target: '3 x 12 Reps', primaryMuscles: ['Lower Traps', 'Lats'], cues: ['Keep arms locked', 'Depress shoulder blades'], pitfalls: ['Bending elbows'], animationType: 'scapular_pull', defaultRest: 90, pillar: 'Vertical Pull', isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 3, name: 'Australian Inverted Rows', target: '3 x 12 Reps', primaryMuscles: ['Rhomboids', 'Mid Traps', 'Biceps'], cues: ['Rigid straight plank', 'Pull chest to bar'], pitfalls: ['Sagging hips', 'Half reps'], animationType: 'inverted_row', defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Vertical Pull'], isStraightArm: false, usesGrip: true, equipment: ['Bar / Rings'] },
      { level: 4, name: 'Eccentric Pull-Up Negatives', target: '3 x 5 Reps (5s descent)', primaryMuscles: ['Lats', 'Brachialis'], cues: ['Chin over bar', 'Control descent evenly'], pitfalls: ['Dropping quickly', 'No dead hang'], animationType: 'pullup_negative', defaultRest: 90, pillar: 'Vertical Pull', isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 5, name: 'Strict Dead-Stop Pull-Ups', target: '3 x 8 Clean Reps', primaryMuscles: ['Lats', 'Biceps', 'Rear Delts'], cues: ['Dead stop at bottom', 'Drive elbows toward hips'], pitfalls: ['Kipping or swinging legs'], animationType: 'strict_pullup', defaultRest: 90, pillar: 'Vertical Pull', isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar'] }
    ]
  },
  {
    id: 'one_arm_pulling',
    title: 'One-Arm Pull-Up Pathway',
    category: 'Elite',
    description: 'Progress from unilateral horizontal/vertical pull variations to a full one-arm pull-up.',
    badge: 'One-Arm Pull',
    isBranch: true,
    parentTrackId: 'pulling',
    requiredParentLevel: 5,
    levels1to5: [
      { level: 1, name: 'Archer Pull-Ups', target: '3 x 6 Reps / Arm', primaryMuscles: ['Lats', 'Biceps', 'Upper Back'], cues: ['Shift weight toward pulling arm', 'Extend assist arm'], pitfalls: ['Twisting torso'], animationType: 'strict_pullup', defaultRest: 90, pillar: 'Vertical Pull', isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 2, name: 'Typewriter Pull-Ups', target: '3 x 5 Reps / Side', primaryMuscles: ['Lats', 'Rear Delts', 'Biceps'], cues: ['Pull high and glide side to side', 'Stay close to bar'], pitfalls: ['Dropping hips'], animationType: 'strict_pullup', defaultRest: 90, pillar: 'Vertical Pull', isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 3, name: 'Band-Assisted One-Arm Pull-Up', target: '3 x 5 Reps / Arm', primaryMuscles: ['Lats', 'Forearms', 'Biceps'], cues: ['Single-arm grip with band assist', 'Controlled lockout'], pitfalls: ['Shoulder hitching'], animationType: 'pullup_negative', defaultRest: 90, pillar: 'Vertical Pull', isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar', 'Resistance Band'] },
      { level: 4, name: 'One-Arm Lock-Offs', target: '3 x 10s Hold / Arm', primaryMuscles: ['Biceps', 'Brachialis', 'Lats'], cues: ['Hold top or 90-degree angle', 'Engage core'], pitfalls: ['Dropping shoulders'], animationType: 'strict_pullup', isIsometric: true, defaultRest: 90, pillar: 'Vertical Pull', isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 5, name: 'Full One-Arm Pull-Up', target: '3 x 2 Clean Reps / Arm', primaryMuscles: ['Lats', 'Biceps', 'Core'], cues: ['Dead hang start', 'Chin cleanly over bar'], pitfalls: ['Kipping momentum'], animationType: 'strict_pullup', defaultRest: 90, pillar: 'Vertical Pull', isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar'] }
    ]
  },
  {
    id: 'front_lever',
    title: 'Front Lever Progression',
    category: 'Advanced',
    description: 'Develop straight-arm lat engagement and horizontal body tension toward the front lever.',
    badge: 'Front Lever',
    isTrunk: true,
    branchIds: ['front_lever_elite'],
    levels1to5: [
      { level: 1, name: 'Feet-Elevated Inverted Rows', target: '3 x 10 Reps', primaryMuscles: ['Mid Traps', 'Rhomboids', 'Lats'], cues: ['Feet on bench', 'Pull chest to bar'], pitfalls: ['Sagging hips'], animationType: 'inverted_row', defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: true, equipment: ['Bar / Rings', 'Bench / Box'] },
      { level: 2, name: 'Tuck Front Lever Hold', target: '3 x 20s Hold', primaryMuscles: ['Lats', 'Core', 'Abs'], cues: ['Depress shoulders', 'Keep back parallel to floor'], pitfalls: ['Bending elbows'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar / Rings'] },
      { level: 3, name: 'Tuck Front Lever Rows', target: '3 x 8 Reps', primaryMuscles: ['Lats', 'Rhomboids', 'Core'], cues: ['Hold tuck position', 'Row torso to bar'], pitfalls: ['Dropping hips'], animationType: 'inverted_row', defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Vertical Pull'], isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar / Rings'] },
      { level: 4, name: 'Advanced Tuck Front Lever Hold', target: '3 x 15s Hold', primaryMuscles: ['Lats', 'Core'], cues: ['Open hip angle slightly', 'Lock elbows'], pitfalls: ['Piking at hips'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar / Rings'] },
      { level: 5, name: 'Single-Leg Front Lever Hold', target: '3 x 12s Hold / Leg', primaryMuscles: ['Lats', 'Obliques', 'Core'], cues: ['Extend one leg straight', 'Keep hips level'], pitfalls: ['Rotating pelvis'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar / Rings'] }
    ]
  },
  {
    id: 'front_lever_elite',
    title: 'Elite Front Lever Mastery',
    category: 'Elite',
    description: 'Transition from single-leg front lever holds into straddle and full lever strength.',
    badge: 'Elite Lever',
    isBranch: true,
    parentTrackId: 'front_lever',
    requiredParentLevel: 5,
    levels1to5: [
      { level: 1, name: 'Ice Cream Makers', target: '3 x 5 Reps', primaryMuscles: ['Lats', 'Core', 'Biceps'], cues: ['Pull to top and extend horizontally', 'Control return'], pitfalls: ['Dropping straight down'], animationType: 'muscle_up', defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Vertical Pull'], isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar / Rings'] },
      { level: 2, name: 'Front Lever Negatives', target: '3 x 4 Reps (5s descent)', primaryMuscles: ['Lats', 'Core'], cues: ['Start inverted or high', 'Lower with straight body'], pitfalls: ['Piking hips'], animationType: 'pullup_negative', defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar / Rings'] },
      { level: 3, name: 'Straddle Front Lever Hold', target: '3 x 12s Hold', primaryMuscles: ['Lats', 'Core', 'Adductors'], cues: ['Spread legs wide', 'Keep torso horizontal'], pitfalls: ['Bent elbows'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar / Rings'] },
      { level: 4, name: 'Full Front Lever Hold', target: '3 x 10s Hold', primaryMuscles: ['Full Posterior Chain', 'Core'], cues: ['Body rigid and parallel', 'Depress scapulae'], pitfalls: ['Sagging hips'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar / Rings'] },
      { level: 5, name: 'Full Front Lever Rows', target: '3 x 4 Reps', primaryMuscles: ['Lats', 'Upper Back', 'Core'], cues: ['Maintain horizontal line', 'Row bar to lower chest'], pitfalls: ['Losing extension'], animationType: 'inverted_row', defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Vertical Pull'], isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar / Rings'] }
    ]
  },
  {
    id: 'back_lever',
    title: 'Back Lever Progression',
    category: 'Advanced',
    description: 'Build shoulder extension mobility, biceps tendon resilience, and back lever holds.',
    badge: 'Back Lever',
    levels1to5: [
      { level: 1, name: 'German Hang', target: '3 x 20s Hold', primaryMuscles: ['Anterior Delts', 'Biceps Tendons', 'Chest'], cues: ['Control shoulder extension', 'Keep ribs tucked'], pitfalls: ['Forcing range past mobility'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Vertical Pull', secondaryPillars: ['Horizontal Push'], isStraightArm: true, usesGrip: true, equipment: ['Rings / Bar'] },
      { level: 2, name: 'Skin the Cat', target: '3 x 5 Reps', primaryMuscles: ['Shoulders', 'Core', 'Lats'], cues: ['Tuck knees through arms', 'Slow controlled rotation'], pitfalls: ['Jerking shoulders'], animationType: 'scapular_pull', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull'], isStraightArm: true, usesGrip: true, equipment: ['Rings / Bar'] },
      { level: 3, name: 'Tuck Back Lever Hold', target: '3 x 15s Hold', primaryMuscles: ['Rear Delts', 'Lats', 'Core'], cues: ['Keep hips at shoulder height', 'Lock elbows'], pitfalls: ['Dropping hips'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Rings / Bar'] },
      { level: 4, name: 'Straddle Back Lever Hold', target: '3 x 12s Hold', primaryMuscles: ['Posterior Chain', 'Core'], cues: ['Open legs wide', 'Neutral head position'], pitfalls: ['Arching excessively'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Rings / Bar'] },
      { level: 5, name: 'Full Back Lever Hold', target: '3 x 10s Hold', primaryMuscles: ['Full Back', 'Core', 'Anterior Delts'], cues: ['Straight body line', 'Active scapular squeeze'], pitfalls: ['Bent elbows'], animationType: 'scapular_pull', isIsometric: true, defaultRest: 90, pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Rings / Bar'] }
    ]
  },
  {
    id: 'muscle_up',
    title: 'Bar Muscle-Up Pathway',
    category: 'Advanced',
    description: 'Transition from pulling strength to explosive upper body turnover over the bar.',
    badge: 'Explosive Power',
    searchAliases: ['muscle up', 'explosive pull', 'straight bar dips', 'bar transition'],
    levels1to5: [
      { level: 1, name: 'Chest-To-Bar Pull-Ups', target: '3 x 8 Explosive Reps', primaryMuscles: ['Lats', 'Upper Back'], cues: ['Pull past chin to touch chest to bar'], pitfalls: ['Pulling only to chin level'], animationType: 'strict_pullup', defaultRest: 90, pillar: 'Vertical Pull', isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 2, name: 'Straight Bar Dips', target: '3 x 10 Full Lockout Reps', primaryMuscles: ['Triceps', 'Lower Chest'], cues: ['Lean shoulders forward over bar', 'Touch stomach to bar'], pitfalls: ['Incomplete lockout at top'], animationType: 'pushup_standard', defaultRest: 90, pillar: 'Vertical Push', isStraightArm: false, usesGrip: true, equipment: ['Straight Bar'], searchAliases: ['straight bar dips', 'bar dips', 'dip'] },
      { level: 3, name: 'Kipping Cast Drills', target: '3 x 5 Transitions', primaryMuscles: ['Core', 'Hip Flexors'], cues: ['Cast outward into arch', 'Drive knees up & pull bar down'], pitfalls: ['Pulling straight up'], animationType: 'muscle_up', defaultRest: 90, pillar: 'Vertical Pull', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 4, name: 'Band-Assisted Bar Muscle-Up', target: '3 x 5 Reps', primaryMuscles: ['Full Upper Body Chain'], cues: ['Loop resistance band around foot', 'Lean chest forward instantly'], pitfalls: ['Chicken-winging over bar'], animationType: 'muscle_up', defaultRest: 90, pillar: 'Vertical Pull', secondaryPillars: ['Vertical Push'], isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar', 'Resistance Band'] },
      { level: 5, name: 'Strict Bar Muscle-Up', target: '3 x 3 Strict Reps', primaryMuscles: ['Lats', 'Chest', 'Triceps'], cues: ['Explosive pull to chest', 'Rapid forward wrist flip'], pitfalls: ['Uneven arm transition', 'Kicking legs wildly'], animationType: 'muscle_up', defaultRest: 90, pillar: 'Vertical Pull', secondaryPillars: ['Vertical Push', 'Core'], isStraightArm: false, usesGrip: true, equipment: ['Pull-Up Bar'] }
    ]
  },
  {
    id: 'dips',
    title: 'Dip Strength Progression',
    category: 'Beginner',
    description: 'Build pressing depth, triceps lockout power, and weighted dip strength.',
    badge: 'Dip Mastery',
    searchAliases: ['dip', 'dips', 'parallel bar dips', 'ring dips', 'weighted dips', 'tricep dips', 'chest dips', 'vertical push'],
    levels1to5: [
      { level: 1, name: 'Support Hold', target: '3 x 30s Hold', primaryMuscles: ['Triceps', 'Anterior Delts', 'Serratus'], cues: ['Lock elbows', 'Depress shoulders'], pitfalls: ['Shrugging into ears'], animationType: 'lsit_support', isIsometric: true, defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Parallel Bars / Dip Station'] },
      { level: 2, name: 'Dip Negatives', target: '3 x 6 Reps (4s descent)', primaryMuscles: ['Chest', 'Triceps', 'Anterior Delts'], cues: ['Control descent to 90 degrees', 'Press up smoothly'], pitfalls: ['Dropping into shoulder impingement'], animationType: 'pushup_standard', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Horizontal Push'], isStraightArm: false, usesGrip: true, equipment: ['Parallel Bars / Dip Station'] },
      { level: 3, name: 'Parallel Bar Dips', target: '3 x 12 Reps', primaryMuscles: ['Chest', 'Triceps', 'Anterior Delts'], cues: ['Slight forward torso lean', 'Full lockout at top'], pitfalls: ['Half reps'], animationType: 'pushup_standard', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Horizontal Push'], isStraightArm: false, usesGrip: true, equipment: ['Parallel Bars / Dip Station'] },
      { level: 4, name: 'Ring Dips', target: '3 x 8 Reps', primaryMuscles: ['Chest', 'Triceps', 'Stabilizers'], cues: ['Keep rings close to ribs', 'Turn out lightly at lockout'], pitfalls: ['Rings flaring outward'], animationType: 'pushup_standard', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Horizontal Push'], isStraightArm: false, usesGrip: true, equipment: ['Gymnastic Rings'] },
      { level: 5, name: 'Weighted Dips', target: '3 x 6 Reps', primaryMuscles: ['Chest', 'Triceps', 'Anterior Delts'], cues: ['Brace core', 'Maintain strict depth and lockout'], pitfalls: ['Excessive forward collapse'], animationType: 'pushup_standard', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Horizontal Push'], isStraightArm: false, usesGrip: true, equipment: ['Dip Belt / Weighted Vest'] }
    ]
  },
  {
    id: 'lower_midrange',
    title: 'Lower-Body Midrange Strength',
    category: 'Beginner',
    description: 'Develop bilateral and unilateral leg resilience, stability, and hip control.',
    badge: 'Leg Stability',
    levels1to5: [
      { level: 1, name: 'Bodyweight Air Squats', target: '3 x 20 Reps', primaryMuscles: ['Quads', 'Glutes'], cues: ['Hips below knee crease', 'Drive through mid-foot'], pitfalls: ['Knee valgus'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 2, name: 'Reverse Lunges', target: '3 x 12 Reps / Leg', primaryMuscles: ['Glutes', 'Quads'], cues: ['Step back smoothly', 'Keep front shin stacked'], pitfalls: ['Over-striding'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 3, name: 'Bulgarian Split Squats', target: '3 x 10 Reps / Leg', primaryMuscles: ['Quads', 'Glutes', 'Hip Flexors'], cues: ['Rear foot elevated', 'Torso slightly forward'], pitfalls: ['Losing balance'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'] },
      { level: 4, name: 'Single-Leg Romanian Deadlifts', target: '3 x 8 Reps / Leg', primaryMuscles: ['Hamstrings', 'Glutes'], cues: ['Hinge from hips', 'Square pelvis to floor'], pitfalls: ['Rounding spine'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: false, equipment: ['Floor / Weights'] },
      { level: 5, name: 'Wall Sits', target: '3 x 60s Hold', primaryMuscles: ['Quads', 'Glutes'], cues: ['Thighs parallel to floor', 'Back flush against wall'], pitfalls: ['Hands resting on thighs'], animationType: 'pistol_squat', isIsometric: true, defaultRest: 90, pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Wall'] }
    ]
  },
  {
    id: 'posterior_chain',
    title: 'Posterior Chain & Nordic Track',
    category: 'Intermediate',
    description: 'Build eccentric hamstring strength and glute power up to the full Nordic curl.',
    badge: 'Nordic Power',
    levels1to5: [
      { level: 1, name: 'Glute Bridges', target: '3 x 15 Reps', primaryMuscles: ['Glutes', 'Hamstrings'], cues: ['Ribs tucked', 'Pause at top lockout'], pitfalls: ['Lumbar hyperextension'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 2, name: 'Single-Leg Glute Bridges', target: '3 x 10 Reps / Leg', primaryMuscles: ['Glutes', 'Hamstrings'], cues: ['Keep hips level', 'Drive through heel'], pitfalls: ['Pelvic drop'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 3, name: 'Sliding Hamstring Curls', target: '3 x 10 Reps', primaryMuscles: ['Hamstrings', 'Calves'], cues: ['Keep hips elevated', 'Smooth eccentric extension'], pitfalls: ['Dropping hips to floor'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Sliders / Towel'] },
      { level: 4, name: 'Nordic Hamstring Curl Negatives', target: '3 x 5 Reps', primaryMuscles: ['Hamstrings'], cues: ['Rigid hip-to-shoulder line', 'Slow controlled lower'], pitfalls: ['Breaking at hips'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Anchor / Pad'] },
      { level: 5, name: 'Full Nordic Curl', target: '3 x 5 Reps', primaryMuscles: ['Hamstrings', 'Glutes'], cues: ['Control descent and pull back up', 'Keep core braced'], pitfalls: ['Bending at waist'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Anchor / Pad'] }
    ]
  },
  {
    id: 'pistol_squat',
    title: 'Single-Leg Pistol Squat Track',
    category: 'Intermediate',
    description: 'Master knee resilience, single-leg power, and ankle mobility from lateral squats to full pistols.',
    badge: 'Leg Mastery',
    levels1to5: [
      { level: 1, name: 'Deep Cossack Squats', target: '3 x 10 Reps / Leg', primaryMuscles: ['Quads', 'Adductors', 'Glutes'], cues: ['Keep working heel flat', 'Sit deep laterally'], pitfalls: ['Collapsing knee inward'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 2, name: 'Single-Leg Step-Downs', target: '3 x 10 Reps / Leg', primaryMuscles: ['VMO', 'Glute Medius'], cues: ['Lower trailing leg slowly', 'Touch heel softly to floor'], pitfalls: ['Plummeting down quickly'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'] },
      { level: 3, name: 'Box Pistol Squats', target: '3 x 8 Reps / Leg', primaryMuscles: ['Quads', 'Hip Flexors'], cues: ['Extend non-working leg out front', 'Lower hips gently to seat'], pitfalls: ['Bouncing off bench'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'] },
      { level: 4, name: 'Counter-Weighted Pistol Squats', target: '3 x 6 Reps / Leg', primaryMuscles: ['Quads', 'Ankle Mobility'], cues: ['Hold weight in front as counter-balance', 'Sit deep into full flexion'], pitfalls: ['Rounding lower back excessively'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Weight / Kettlebell'] },
      { level: 5, name: 'Freestanding Pistol Squat', target: '3 x 5 Reps / Leg', primaryMuscles: ['Quads', 'Full Leg Chain'], cues: ['Unassisted deep squat', 'Drive up through mid-foot and heel'], pitfalls: ['Heel coming off ground', 'Losing balance'], animationType: 'pistol_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor'] }
    ]
  },
  {
    id: 'dragon_squat',
    title: 'Dragon Squat Masterclass',
    category: 'Advanced',
    description: 'Master the ultimate single-leg squat: thread non-working leg behind & out sideways.',
    badge: 'Elite Leg Skill',
    levels1to5: [
      { level: 1, name: 'Deep Curtsy Squats', target: '3 x 12 Reps / Leg', primaryMuscles: ['Glute Medius', 'Quads'], cues: ['Step rear foot diagonally back', 'Keep front heel glued to floor'], pitfalls: ['Collapsing front knee inward'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 2, name: 'Elevated Shrimp Squats', target: '3 x 8 Reps / Leg', primaryMuscles: ['Quads', 'Glutes'], cues: ['Hold rear ankle behind back', 'Descend until rear knee touches floor'], pitfalls: ['Plummeting onto hard floor'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'] },
      { level: 3, name: 'Assisted Dragon Squat', target: '3 x 6 Reps / Leg', primaryMuscles: ['Hip Rotators', 'Ankles'], cues: ['Hold pole for light balance', 'Sweep leg out laterally'], pitfalls: ['Pulling heavily with arms'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: true, equipment: ['Pole / Rig'] },
      { level: 4, name: 'Box Dragon Squat Negatives', target: '3 x 5 Reps / Leg', primaryMuscles: ['Quads', 'Glute Max'], cues: ['Stand on low box', 'Control descent for 4 seconds'], pitfalls: ['Dropping too fast at bottom'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'] },
      { level: 5, name: 'Freestanding Dragon Squat', target: '3 x 3 Clean Reps / Leg', primaryMuscles: ['Full Lower Body Chain', 'Core'], cues: ['Unassisted deep single-leg squat', 'Torso dips parallel to floor'], pitfalls: ['Working heel popping up'], animationType: 'dragon_squat', defaultRest: 90, pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor'] }
    ]
  },
  {
    id: 'hanging_core',
    title: 'Hanging Core Progression',
    category: 'Intermediate',
    description: 'Build grip-supported anterior and rotational core control from knee raises to wipers.',
    badge: 'Hanging Core',
    levels1to5: [
      { level: 1, name: 'Dead Hang Knee Raises', target: '3 x 12 Reps', primaryMuscles: ['Lower Abs', 'Hip Flexors'], cues: ['Dead hang start', 'Curl pelvis up'], pitfalls: ['Swinging momentum'], animationType: 'seated_pike_compression', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 2, name: 'Hanging Straight-Leg Raises', target: '3 x 10 Reps', primaryMuscles: ['Abs', 'Hip Flexors'], cues: ['Keep knees locked', 'Raise legs to horizontal'], pitfalls: ['Bending knees'], animationType: 'seated_pike_compression', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 3, name: 'Toes-to-Bar', target: '3 x 8 Reps', primaryMuscles: ['Rectus Abdominis', 'Lats'], cues: ['Control swing', 'Tap toes cleanly to bar'], pitfalls: ['Excessive kipping'], animationType: 'seated_pike_compression', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 4, name: 'Hanging Oblique Raises', target: '3 x 8 Reps / Side', primaryMuscles: ['Obliques', 'Abs'], cues: ['Lift legs diagonally', 'Control descent'], pitfalls: ['Twisting shoulders'], animationType: 'seated_pike_compression', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 5, name: 'Tuck Hanging Windshield Wipers', target: '3 x 6 Reps / Side', primaryMuscles: ['Obliques', 'Core'], cues: ['Keep knees tucked high', 'Rotate pelvis smoothly'], pitfalls: ['Dropping feet'], animationType: 'seated_pike_compression', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar'] }
    ]
  },
  {
    id: 'lateral_core_flag',
    title: 'Lateral Core & Human Flag Track',
    category: 'Advanced',
    description: 'Develop anti-rotation obliques and side-lever leverage up to the tuck human flag.',
    badge: 'Flag Core',
    levels1to5: [
      { level: 1, name: 'Side Plank Hold', target: '3 x 45s / Side', primaryMuscles: ['Obliques', 'Quadratus Lumborum'], cues: ['Stacked hips', 'Push floor away'], pitfalls: ['Hips sagging'], animationType: 'hollow_body', isIsometric: true, defaultRest: 90, pillar: 'Core', isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 2, name: 'Copenhagen Plank Hold', target: '3 x 30s / Side', primaryMuscles: ['Adductors', 'Obliques'], cues: ['Top leg on bench', 'Keep torso straight'], pitfalls: ['Rotating chest down'], animationType: 'hollow_body', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'], isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'] },
      { level: 3, name: 'Hanging Oblique Crunches', target: '3 x 10 Reps / Side', primaryMuscles: ['Obliques', 'Abs'], cues: ['Draw knees toward one elbow', 'Pause at top'], pitfalls: ['Swinging'], animationType: 'seated_pike_compression', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull'], isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { level: 4, name: 'Clutch Flag Hold', target: '3 x 15s / Side', primaryMuscles: ['Obliques', 'Lats', 'Chest'], cues: ['Strong top push, bottom pull', 'Keep body tight'], pitfalls: ['Collapsing shoulder'], animationType: 'hollow_body', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Horizontal Push'], isStraightArm: true, usesGrip: true, equipment: ['Vertical Pole / Rig'] },
      { level: 5, name: 'Tuck Human Flag Hold', target: '3 x 10s / Side', primaryMuscles: ['Obliques', 'Deltoids', 'Lats'], cues: ['Tuck knees to chest', 'Press bottom arm straight'], pitfalls: ['Dropping hips'], animationType: 'hollow_body', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Push'], isStraightArm: true, usesGrip: true, equipment: ['Vertical Pole / Rig'] }
    ]
  },
  {
    id: 'dragon-flag',
    title: 'Dragon Flag Progression',
    category: 'Elite',
    description: 'Build floor and bench anti-extension strength with progressive lever lengths.',
    badge: 'Elite Core',
    isTrunk: true,
    branchIds: ['dragon_flag_elite'],
    levels1to5: [
      { level: 1, name: 'Reverse Crunches', target: '3 x 12 Reps', cues: ['Control lower back on mat'], pitfalls: ['Dropping legs too fast'], primaryMuscles: ['Lower Abs'], animationType: 'seated_pike_compression', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'], isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 2, name: 'Ab Wheel / Ring Rollouts (Knees)', target: '3 x 10 Reps', cues: ['Tuck pelvis under', 'Brace core before rolling out'], pitfalls: ['Arching lower back'], primaryMuscles: ['Rectus Abdominis', 'Lats'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Horizontal Push'], isStraightArm: true, usesGrip: true, equipment: ['Ab Wheel / Rings'] },
      { level: 3, name: 'Tuck Dragon Flag Raises', target: '3 x 8 Reps', cues: ['Keep knees tucked to chest'], pitfalls: ['Bending arms'], primaryMuscles: ['Rectus Abdominis'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull', 'Leg Power'], isStraightArm: false, usesGrip: true, equipment: ['Bench / Rig'] },
      { level: 4, name: 'Straddle Dragon Flag Hold', target: '3 x 15s Hold', cues: ['Open legs wide to shorten lever'], pitfalls: ['Knees bending'], primaryMuscles: ['Obliques & Abdominals'], isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'], isStraightArm: false, usesGrip: true, equipment: ['Bench / Rig'] },
      { level: 5, name: 'Single-Leg Dragon Flag Lowers', target: '3 x 4 Reps / Leg', cues: ['Extend one leg, tuck other'], pitfalls: ['Asymmetric torso rotation'], primaryMuscles: ['Unilateral Core Chain'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'], isStraightArm: false, usesGrip: true, equipment: ['Bench / Rig'] }
    ]
  },
  {
    id: 'dragon_flag_elite',
    title: 'Dragon Flag Elite Sub-Track',
    category: 'Elite',
    description: 'Full straight-body, weighted, and press variations of the dragon flag.',
    badge: 'Dragon Flag Master',
    isBranch: true,
    parentTrackId: 'dragon-flag',
    requiredParentLevel: 5,
    levels1to5: [
      { level: 1, name: 'Full Dragon Flag Negatives', target: '3 x 5 Reps (5s descent)', cues: ['Rigid straight body line', '5 second lower'], pitfalls: ['Hips breaking at waist'], primaryMuscles: ['Full Core', 'Lats'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull', 'Leg Power'], isStraightArm: false, usesGrip: true, equipment: ['Bench / Rig'] },
      { level: 2, name: 'Full Straight-Body Dragon Flag', target: '3 x 5 Reps', cues: ['Pivoting only on upper back/shoulders'], pitfalls: ['Arching back'], primaryMuscles: ['Elite Core & Posterior Chain'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull', 'Leg Power'], isStraightArm: false, usesGrip: true, equipment: ['Bench / Rig'] },
      { level: 3, name: 'Weighted Dragon Flag Negatives', target: '3 x 3 Reps', cues: ['Hold ankle weight or plate'], pitfalls: ['Losing spinal rigidity'], primaryMuscles: ['Advanced Core'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Pull', 'Leg Power'], isStraightArm: false, usesGrip: true, equipment: ['Bench / Rig', 'Weights'] },
      { level: 4, name: 'Dragon Flag Flutter Kicks', target: '3 x 30s', cues: ['Maintain rigid horizontal hover'], pitfalls: ['Bouncing hips'], primaryMuscles: ['Deep Transverse Abdominis'], isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'], isStraightArm: false, usesGrip: true, equipment: ['Bench / Rig'] },
      { level: 5, name: 'Straddle-to-Full Press Dragon Flag', target: '3 x 3 Reps', cues: ['Zero momentum ascent & descent'], pitfalls: ['Crashing down on neck'], primaryMuscles: ['Supreme Calisthenics Core'], defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power', 'Vertical Pull'], isStraightArm: false, usesGrip: true, equipment: ['Bench / Rig'] }
    ]
  },
  {
    id: 'inversion-master',
    title: 'Handstand & Inversion Mastery',
    category: 'Intermediate',
    description: 'Dedicated handstand balance track from wrist prep and hollow line to freestanding holds.',
    badge: 'Handstand Balance',
    isTrunk: true,
    branchIds: ['handstand_pushup'],
    searchAliases: ['handstand', 'inversion', 'balance', 'overhead hold', 'vertical push'],
    levels1to5: [
      { level: 1, name: 'Wrist Conditioning', target: '3 x 30s', cues: ['Keep palms flat', 'Distribute weight evenly across fingers'], pitfalls: ['Wrists lifting off ground'], primaryMuscles: ['Wrist Flexors', 'Forearms'], animationType: 'hollow_body', isIsometric: true, defaultRest: 90, pillar: 'Vertical Push', isStraightArm: true, usesGrip: false, equipment: ['Floor'], searchAliases: ['wrist prep', 'pressing prep'] },
      { level: 2, name: 'Hollow Body Holds', target: '3 x 45s', cues: ['Press lower back flat into floor', 'Squeeze glutes'], pitfalls: ['Arching lower back'], primaryMuscles: ['Core', 'Abs'], animationType: 'hollow_body', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Push'], isStraightArm: true, usesGrip: false, equipment: ['Floor'] },
      { level: 3, name: 'Chest-to-Wall Handstand Hold', target: '3 x 30s Hold', cues: ['Shrug shoulders into ears', 'Tuck chin slightly'], pitfalls: ['Banana arch'], primaryMuscles: ['Shoulders', 'Upper Back'], animationType: 'hs_wall', isIsometric: true, defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: false, equipment: ['Wall'], searchAliases: ['wall handstand', 'overhead hold'] },
      { level: 4, name: 'Wall-Facing Shoulder Taps', target: '3 x 6 Taps / Arm', cues: ['Shift weight smoothly over planted arm', 'Minimize hip sway'], pitfalls: ['Rushing taps', 'Arching lower back'], primaryMuscles: ['Deltoids', 'Core', 'Serratus'], animationType: 'hs_wall', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: false, equipment: ['Wall'] },
      { level: 5, name: 'Freestanding Handstand Hold', target: '3 x 15s Hold', cues: ['Grip floor with fingertips', 'Stack wrists, shoulders, hips, and ankles'], pitfalls: ['Bending elbows', 'Looking away from floor'], primaryMuscles: ['Full Body', 'Shoulders'], animationType: 'hs_freestanding', isIsometric: true, defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: false, equipment: ['Floor'], searchAliases: ['freestanding kick-up', 'handstand balance'] }
    ]
  },
  {
    id: 'handstand_pushup',
    title: 'Handstand Push-Up Pathway',
    category: 'Advanced',
    description: 'Progress from pike pressing to strict wall and freestanding handstand push-ups.',
    badge: 'Overhead Press',
    isBranch: true,
    parentTrackId: 'inversion-master',
    requiredParentLevel: 5,
    searchAliases: ['hspu', 'handstand push-up', 'pike push-up', 'overhead press', 'vertical push'],
    levels1to5: [
      { level: 1, name: 'Pike Push-Ups', target: '3 x 10 Reps', primaryMuscles: ['Anterior Delts', 'Triceps'], cues: ['High hips', 'Head lowers forward in a tripod'], pitfalls: ['Elbows flaring wide'], animationType: 'hs_wall', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor'] },
      { level: 2, name: 'Elevated Pike Push-Ups', target: '3 x 8 Reps', primaryMuscles: ['Deltoids', 'Triceps', 'Upper Traps'], cues: ['Feet elevated on box', 'Stack torso vertically'], pitfalls: ['Sagging mid-section'], animationType: 'hs_wall', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'] },
      { level: 3, name: 'Wall-Supported Eccentric HSPU', target: '3 x 4 Reps (4s descent)', primaryMuscles: ['Deltoids', 'Triceps'], cues: ['Control lowering to crown of head', 'Keep elbows stacked'], pitfalls: ['Crashing head to floor'], animationType: 'hs_wall', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Wall'] },
      { level: 4, name: 'Strict Wall Handstand Push-Ups', target: '3 x 5 Reps', primaryMuscles: ['Shoulders', 'Triceps', 'Core'], cues: ['Hollow body tension', 'Full lockout at top'], pitfalls: ['Kipping off wall'], animationType: 'hs_wall', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Wall'] },
      { level: 5, name: 'Freestanding Handstand Push-Ups', target: '3 x 3 Reps', primaryMuscles: ['Shoulders', 'Triceps', 'Stabilizers'], cues: ['Balance through fingertips', 'Smooth vertical press'], pitfalls: ['Excessive arch'], animationType: 'hs_freestanding', defaultRest: 90, pillar: 'Vertical Push', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor / Parallettes'] }
    ]
  },
  {
    id: 'lsit_core',
    title: 'L-Sit & Compression Core',
    category: 'Intermediate',
    description: 'Master hip flexor compression, active rectus abdominis strength, and straight-arm support.',
    badge: 'Core Tension',
    searchAliases: ['parallettes', 'parallel bars', 'support hold', 'compression'],
    levels1to5: [
      { level: 1, name: 'Seated Pike Compression Lifts', target: '3 x 15 Reps', primaryMuscles: ['Hip Flexors', 'Lower Abs'], cues: ['Place hands by knees', 'Lift heels off floor'], pitfalls: ['Leaning backward'], animationType: 'seated_pike_compression', defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power'], isStraightArm: true, usesGrip: false, equipment: ['Floor'] },
      { level: 2, name: 'Tuck L-Sit Hold', target: '3 x 20s Hold', primaryMuscles: ['Abs', 'Triceps', 'Serratus'], cues: ['Push hands into floor to depress shoulders', 'Pull knees to chest'], pitfalls: ['Shoulders shrugging into ears'], animationType: 'lsit_support', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Vertical Push'], isStraightArm: true, usesGrip: false, equipment: ['Floor / Parallettes'] },
      { level: 3, name: 'Single-Leg Extended L-Sit', target: '3 x 15s Hold / Leg', primaryMuscles: ['Hip Flexors', 'Quads'], cues: ['Extend one leg straight', 'Lock elbows'], pitfalls: ['Extended leg dipping'], animationType: 'lsit_support', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power', 'Vertical Push'], isStraightArm: true, usesGrip: false, equipment: ['Parallettes / Bars'] },
      { level: 4, name: 'Freestanding L-Sit Hold', target: '3 x 15s Hold', primaryMuscles: ['Rectus Abdominis', 'Quads'], cues: ['Both legs extended parallel to ground', 'Push ground away'], pitfalls: ['Legs sagging toward floor'], animationType: 'lsit_support', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power', 'Vertical Push'], isStraightArm: true, usesGrip: false, equipment: ['Parallettes / Bars'] },
      { level: 5, name: 'V-Sit Compression Hold', target: '3 x 10s Hold', primaryMuscles: ['Upper/Lower Abs', 'Hip Flexors'], cues: ['Drive feet upward past 90 degrees', 'Intense core compression'], pitfalls: ['Bending knees'], animationType: 'vsit_compression', isIsometric: true, defaultRest: 90, pillar: 'Core', secondaryPillars: ['Leg Power', 'Vertical Push'], isStraightArm: true, usesGrip: false, equipment: ['Parallettes / Bars'] }
    ]
  }
];

export const ACCESSORY_CONDITIONING_POOL = [
  // Prehab & Scapula
  { id: 'acc_scap_pushups', name: 'Scapular Push-Ups', category: 'Prehab & Scapula', target: '3 x 15 Reps', pillar: 'Horizontal Push', isStraightArm: true, usesGrip: false, equipment: ['Floor'], defaultRest: 60 },
  { id: 'acc_band_pull_aparts', name: 'Band Pull-Aparts', category: 'Prehab & Scapula', target: '3 x 20 Reps', pillar: 'Horizontal Pull', isStraightArm: true, usesGrip: true, equipment: ['Resistance Band'], defaultRest: 60 },
  { id: 'acc_ring_face_pulls', name: 'Ring Face Pulls', category: 'Prehab & Scapula', target: '3 x 15 Reps', pillar: 'Horizontal Pull', isStraightArm: false, usesGrip: true, equipment: ['Gymnastic Rings'], defaultRest: 60 },
  { id: 'acc_wall_slides', name: 'Wall Slides', category: 'Prehab & Scapula', target: '3 x 12 Reps', pillar: 'Vertical Push', isStraightArm: false, usesGrip: false, equipment: ['Wall'], defaultRest: 60 },
  { id: 'acc_external_rotations', name: 'External Rotations', category: 'Prehab & Scapula', target: '3 x 15 Reps / Arm', pillar: 'Horizontal Pull', isStraightArm: false, usesGrip: true, equipment: ['Resistance Band / Cable'], defaultRest: 60 },
  { id: 'acc_jefferson_curls', name: 'Jefferson Curls', category: 'Prehab & Scapula', target: '3 x 8 Reps', pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Barbell / Dumbbell'], defaultRest: 75 },
  { id: 'acc_calf_raises', name: 'Single-Leg Calf Raises', category: 'Prehab & Scapula', target: '3 x 15 Reps / Leg', pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Floor / Step'], defaultRest: 60 },
  { id: 'acc_tibialis_raises', name: 'Tibialis Raises', category: 'Prehab & Scapula', target: '3 x 20 Reps', pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Wall / Tib Bar'], defaultRest: 60 },

  // Rings & Straight-Arm
  { id: 'acc_rto_support', name: 'Ring Turned-Out Support Hold', category: 'Rings & Straight-Arm', target: '3 x 30s Hold', pillar: 'Vertical Push', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: true, equipment: ['Gymnastic Rings'], isIsometric: true, defaultRest: 90 },
  { id: 'acc_ring_bulgarian_dips', name: 'Ring Bulgarian Dips', category: 'Rings & Straight-Arm', target: '3 x 8 Reps', pillar: 'Vertical Push', secondaryPillars: ['Horizontal Push'], isStraightArm: false, usesGrip: true, equipment: ['Gymnastic Rings'], defaultRest: 90 },
  { id: 'acc_pelican_curls', name: 'Pelican Curls', category: 'Rings & Straight-Arm', target: '3 x 8 Reps', pillar: 'Vertical Pull', isStraightArm: false, usesGrip: true, equipment: ['Gymnastic Rings'], defaultRest: 90 },

  // Conditioning / AMRAP
  { id: 'cond_burpees', name: 'Burpees', category: 'Conditioning / AMRAP', target: '3 x 15 Reps', pillar: 'Horizontal Push', secondaryPillars: ['Leg Power'], isStraightArm: false, usesGrip: false, equipment: ['Floor'], defaultRest: 60 },
  { id: 'cond_mountain_climbers', name: 'Mountain Climbers', category: 'Conditioning / AMRAP', target: '3 x 40s', pillar: 'Core', secondaryPillars: ['Leg Power'], isStraightArm: false, usesGrip: false, equipment: ['Floor'], defaultRest: 45 },
  { id: 'cond_jumping_jacks', name: 'Jumping Jacks', category: 'Conditioning / AMRAP', target: '3 x 60s', pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Floor'], defaultRest: 45 },
  { id: 'cond_high_knees', name: 'High Knees', category: 'Conditioning / AMRAP', target: '3 x 40s', pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: false, equipment: ['Floor'], defaultRest: 45 },
  { id: 'cond_box_jumps', name: 'Box Jumps', category: 'Conditioning / AMRAP', target: '3 x 10 Reps', pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Bench / Box'], defaultRest: 75 },
  { id: 'cond_broad_jumps', name: 'Broad Jumps', category: 'Conditioning / AMRAP', target: '3 x 8 Reps', pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Floor'], defaultRest: 75 },
  { id: 'cond_superman_holds', name: 'Superman Holds', category: 'Conditioning / AMRAP', target: '3 x 30s Hold', pillar: 'Horizontal Pull', secondaryPillars: ['Core'], isStraightArm: true, usesGrip: false, equipment: ['Floor'], isIsometric: true, defaultRest: 60 },
  { id: 'cond_reverse_hyper', name: 'Reverse Hyperextensions', category: 'Conditioning / AMRAP', target: '3 x 15 Reps', pillar: 'Leg Power', secondaryPillars: ['Core'], isStraightArm: false, usesGrip: true, equipment: ['Bench / Reverse Hyper'], defaultRest: 60 },

  // Extra Lower / Core
  { id: 'extra_walking_lunges', name: 'Walking Lunges', category: 'Extra Lower/Core', target: '3 x 20 Steps', pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Floor'], defaultRest: 60 },
  { id: 'extra_sissy_squats', name: 'Sissy Squats', category: 'Extra Lower/Core', target: '3 x 10 Reps', pillar: 'Leg Power', isStraightArm: false, usesGrip: false, equipment: ['Floor / Rig'], defaultRest: 75 },
  { id: 'extra_seated_straddle_lifts', name: 'Seated Straddle Leg Lifts', category: 'Extra Lower/Core', target: '3 x 12 Reps', pillar: 'Core', secondaryPillars: ['Leg Power'], isStraightArm: true, usesGrip: false, equipment: ['Floor'], defaultRest: 60 },
  { id: 'extra_rkc_plank', name: 'RKC Plank', category: 'Extra Lower/Core', target: '3 x 30s Hold', pillar: 'Core', isStraightArm: false, usesGrip: false, equipment: ['Floor'], isIsometric: true, defaultRest: 60 }
];

export const MOBILITY_RECOVERY_MODULE = [
  {
    id: 'shoulder-bulletproofing',
    title: 'Shoulder & Rotator Health',
    category: 'Recovery & Mobility',
    exercises: [
      { name: 'Band Dislocates', target: '3 x 15 Reps', focus: 'Thoracic & Scapular Range', defaultRest: 90, isStraightArm: true, usesGrip: true, equipment: ['Resistance Band'] },
      { name: 'Face Pulls', target: '3 x 15 Reps', focus: 'External Rotators & Posture', defaultRest: 90, isStraightArm: false, usesGrip: true, equipment: ['Cable / Band'] },
      { name: 'Y-W-T Raises', target: '3 x 10 Reps each', focus: 'Lower Traps & Stability', defaultRest: 90, isStraightArm: false, usesGrip: false, equipment: ['Floor / Bench'] }
    ]
  },
  {
    id: 'elbow-tendon-care',
    title: 'Elbow & Tendon Conditioning',
    category: 'Recovery & Mobility',
    exercises: [
      { name: 'Straight-Arm Scapular Hangs', target: '3 x 30s', focus: 'Tendon Load Adaptation', isIsometric: true, defaultRest: 90, isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { name: 'Reverse Wrist Curls', target: '3 x 15 Reps', focus: 'Forearm Extensor Strength', defaultRest: 90, isStraightArm: false, usesGrip: true, equipment: ['Dumbbell / Bar'] }
    ]
  },
  {
    id: 'spine-decompression',
    title: 'Spinal Decompression & Core Release',
    category: 'Recovery & Mobility',
    exercises: [
      { name: 'Dead Hangs', target: '3 x 45s', focus: 'Lat & Spinal Decompression', isIsometric: true, defaultRest: 90, isStraightArm: true, usesGrip: true, equipment: ['Pull-Up Bar'] },
      { name: 'Cat-Cow Flow', target: '2 Minutes', focus: 'Thoracic Mobility', defaultRest: 90, isStraightArm: false, usesGrip: false, equipment: ['Floor'] }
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
  'Vertical Pull': ['pulling', 'one_arm_pulling', 'muscle_up'],
  'Horizontal Pull': ['pulling', 'front_lever', 'front_lever_elite', 'back_lever', 'dragon-flag', 'dragon_flag_elite'],
  'Vertical Push': ['dips', 'inversion-master', 'handstand_pushup', 'muscle_up', 'lsit_core'],
  'Horizontal Push': ['pushing', 'one_arm_pushup', 'planche_pushup', 'planche_elite', 'back_lever'],
  'Leg Power': ['lower_midrange', 'posterior_chain', 'dragon_squat', 'pistol_squat', 'lsit_core', 'dragon-flag', 'dragon_flag_elite'],
  'Core': ['hanging_core', 'lateral_core_flag', 'dragon-flag', 'dragon_flag_elite', 'lsit_core', 'inversion-master', 'handstand_pushup', 'one_arm_pushup', 'planche_pushup', 'planche_elite', 'front_lever', 'front_lever_elite', 'back_lever', 'dragon_squat']
};

export const VOLUME_CATEGORIES = {
  Push: ['pushing', 'one_arm_pushup', 'planche_pushup', 'planche_elite', 'dips', 'handstand_pushup'],
  Pull: ['pulling', 'one_arm_pulling', 'front_lever', 'front_lever_elite', 'back_lever', 'muscle_up'],
  Core: ['hanging_core', 'lateral_core_flag', 'dragon-flag', 'dragon_flag_elite', 'lsit_core'],
  Legs: ['lower_midrange', 'posterior_chain', 'dragon_squat', 'pistol_squat'],
  Balance: ['inversion-master']
};

export const TENDON_INTENSIVE_MOVEMENTS = [
  'Wall-Supported Eccentric HSPU',
  'Strict Wall Handstand Push-Ups',
  'Freestanding Handstand Push-Ups',
  'Full Dragon Flag Negatives',
  'Weighted Dragon Flag Negatives',
  'One-Arm Push-Up Negatives',
  'Freestanding One-Arm Push-Up',
  'Eccentric Pull-Up Negatives',
  'One-Arm Lock-Offs',
  'Full One-Arm Pull-Up',
  'Pseudo Planche Push-Ups',
  'Tuck Planche Hold',
  'Tuck Planche Push-Ups',
  'Advanced Tuck Planche Hold',
  'Advanced Tuck Planche Push-Ups',
  'Straddle Planche Hold',
  'Straddle Planche Push-Ups',
  'Full Planche Hold',
  'Full Planche Push-Up',
  'Front Lever Negatives',
  'German Hang',
  'Skin the Cat',
  'Straddle Back Lever Hold',
  'Full Back Lever Hold',
  'Tuck Human Flag Hold',
  'Pelican Curls',
  'Straight Bar Dips',
  'Ring Dips',
  'Weighted Dips',
  'Strict Bar Muscle-Up',
  'Nordic Hamstring Curl Negatives',
  'Full Nordic Curl',
  'Box Dragon Squat Negatives',
  'Freestanding L-Sit Hold',
  'V-Sit Compression Hold'
];
