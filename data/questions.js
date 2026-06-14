// 460 study questions for the California Class C (regular license) knowledge test.
// Each: { cat, q, options[3], answer (0-based index), why }
const questions = [
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "Honking your horn is appropriate:",
    "options": [
      "At pedestrians always",
      "To warn others of danger and avoid a collision",
      "To express anger"
    ],
    "answer": 1,
    "why": "Use the horn to warn of danger, not to express frustration."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "When a sign shows a speed for a curve or ramp, that speed is:",
    "options": [
      "A safe speed in good conditions",
      "The minimum safe speed",
      "Only a suggestion you may ignore"
    ],
    "answer": 0,
    "why": "Advisory curve/ramp speeds indicate a safe speed in good conditions; slow further in poor conditions."
  },
  {
    "cat": "Freeway Driving",
    "q": "On the freeway, you should look ahead about:",
    "options": [
      "Only at the car in front",
      "Just past your hood",
      "10 to 15 seconds ahead"
    ],
    "answer": 2,
    "why": "Scan well ahead—about 10 to 15 seconds—to anticipate changes and avoid last-minute moves."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "Leaving the scene of an injury collision (hit and run) is:",
    "options": [
      "Allowed if you call later",
      "A serious crime",
      "A minor infraction"
    ],
    "answer": 1,
    "why": "Hit and run involving injury is a serious crime with severe penalties."
  },
  {
    "cat": "School Buses & Zones",
    "q": "Flashing yellow lights on a school bus mean:",
    "options": [
      "The bus is about to stop; prepare to stop",
      "Pass quickly",
      "The bus is parked"
    ],
    "answer": 0,
    "why": "Yellow flashing lights warn that the bus is about to stop; slow down and prepare to stop."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "A solid white line between lanes means:",
    "options": [
      "Lane changes are discouraged or prohibited",
      "You may change lanes freely",
      "The road ends"
    ],
    "answer": 0,
    "why": "A solid white line discourages or prohibits lane changes; cross it only when necessary and safe."
  },
  {
    "cat": "Parking",
    "q": "When parking uphill next to a curb, you should turn the front wheels:",
    "options": [
      "Away from the curb so a rolling car is stopped by the curb",
      "Parallel to the curb",
      "Toward the curb"
    ],
    "answer": 0,
    "why": "Uphill with a curb, turn wheels away from the curb (left) and let the car roll back slightly so the rear of a front tire rests against the curb."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If you have to stop on the freeway in an emergency, you should:",
    "options": [
      "Get well onto the shoulder and use flashers",
      "Leave the car running in the lane",
      "Stop in any lane"
    ],
    "answer": 0,
    "why": "Pull as far onto the shoulder as possible and use flashers to warn others."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "Pickup truck cargo beds:",
    "options": [
      "Are safe for passengers",
      "Need no restraints",
      "Are generally illegal for passengers, especially children"
    ],
    "answer": 2,
    "why": "Riding in the open bed of a pickup is generally prohibited, particularly for children."
  },
  {
    "cat": "Turns & Signals",
    "q": "When turning, you should:",
    "options": [
      "Look in the direction you intend to go and check for pedestrians",
      "Look only ahead",
      "Close your windows"
    ],
    "answer": 0,
    "why": "Look where you intend to go and watch for pedestrians and cyclists before and during the turn."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "When the pavement has a broken yellow line down the middle of a two-lane road, it means:",
    "options": [
      "The road is one-way",
      "Passing is never allowed",
      "Passing is allowed when safe on your side"
    ],
    "answer": 2,
    "why": "A broken yellow centerline permits passing when it is safe on your side."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "A driver license must be renewed:",
    "options": [
      "Never",
      "Only after a crash",
      "By its expiration date"
    ],
    "answer": 2,
    "why": "Renew your license on or before its expiration date."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "A Class C driver may tow a trailer:",
    "options": [
      "Only two at a time",
      "Of any weight",
      "Under the weight limits allowed for Class C"
    ],
    "answer": 2,
    "why": "Class C allows towing trailers within specified weight limits, not unlimited or double trailers."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If your vehicle starts to skid, you should:",
    "options": [
      "Brake hard",
      "Accelerate",
      "Steer in the direction you want the front to go and ease off the gas"
    ],
    "answer": 2,
    "why": "Ease off the gas and steer gently in the direction you want the front of the car to go."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "Covering the brake (resting your foot near it) is useful when:",
    "options": [
      "Parked",
      "On open highway",
      "Approaching a hazard or busy area"
    ],
    "answer": 2,
    "why": "Cover the brake near intersections, schools, or hazards to react faster."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "Motorcyclists may move within their lane to:",
    "options": [
      "Avoid road hazards and be seen",
      "Block cars",
      "Show off"
    ],
    "answer": 0,
    "why": "Motorcyclists often adjust position within the lane to dodge hazards and improve visibility."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "When turning left at an intersection, you must yield to:",
    "options": [
      "Oncoming traffic and pedestrians",
      "No one if you have a green light",
      "Only pedestrians"
    ],
    "answer": 0,
    "why": "A left-turning driver must yield to oncoming vehicles and to pedestrians in the crosswalk."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "Seat belts work best when:",
    "options": [
      "Worn snugly across the lap and shoulder",
      "Worn loosely",
      "Worn under the arm"
    ],
    "answer": 0,
    "why": "Wear the lap belt low and snug across the hips and the shoulder belt across the chest."
  },
  {
    "cat": "School Buses & Zones",
    "q": "In a school zone, you should watch especially for:",
    "options": [
      "Trucks",
      "Trains",
      "Children crossing or darting out"
    ],
    "answer": 2,
    "why": "Watch for children who may cross unexpectedly or step into the street near schools."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "A motorcycle is entitled to:",
    "options": [
      "Only the shoulder",
      "A full lane width",
      "Half a lane"
    ],
    "answer": 1,
    "why": "A motorcyclist is entitled to use a full lane; do not share a lane with a motorcycle."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "When traffic permits, the safest way to handle a lane that is ending (merge) is to:",
    "options": [
      "Stop and wait",
      "Adjust speed and merge smoothly when there is a gap",
      "Force your way in"
    ],
    "answer": 1,
    "why": "Match speed to traffic and merge into a safe gap rather than stopping abruptly."
  },
  {
    "cat": "Turns & Signals",
    "q": "You must signal continuously during the last ____ before a turn.",
    "options": [
      "100 feet",
      "75 feet",
      "50 feet"
    ],
    "answer": 0,
    "why": "Signal continuously during the last 100 feet before turning."
  },
  {
    "cat": "Freeway Driving",
    "q": "When merging onto a freeway, you should be driving:",
    "options": [
      "At the on-ramp speed limit",
      "At or near the speed of freeway traffic",
      "5 to 10 mph slower than freeway traffic"
    ],
    "answer": 1,
    "why": "Match your speed to freeway traffic so you can merge into a gap smoothly."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "Behind a large truck, you should leave extra room because:",
    "options": [
      "Trucks are slow",
      "Trucks stop faster",
      "You cannot see ahead and the truck needs more stopping room"
    ],
    "answer": 2,
    "why": "Large trucks block your view ahead and take longer to stop, so keep extra distance."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "If passengers are distracting you, you should:",
    "options": [
      "Drive faster",
      "Ignore the road",
      "Ask them to help keep it calm or pull over"
    ],
    "answer": 2,
    "why": "Manage in-car distractions by asking for quiet or pulling over if needed."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "At a stop sign, you must stop:",
    "options": [
      "Only if cross traffic is present",
      "Anywhere near the intersection",
      "At the limit line, crosswalk, or before entering the intersection"
    ],
    "answer": 2,
    "why": "Stop at the limit line, then the crosswalk, then the edge of the intersection if there is no line."
  },
  {
    "cat": "Parking",
    "q": "When backing into a parking space, you should:",
    "options": [
      "Check mirrors and look over your shoulder",
      "Rely on the backup camera only",
      "Reverse quickly"
    ],
    "answer": 0,
    "why": "Use mirrors and physically look over your shoulder; do not rely solely on a camera."
  },
  {
    "cat": "Passing",
    "q": "You may cross a double yellow line to pass when:",
    "options": [
      "Never",
      "The other side's line is broken",
      "The line on your side is broken"
    ],
    "answer": 2,
    "why": "Pass only when the line on YOUR side of the center is broken."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "When approaching an intersection where you intend to go straight, and another driver is signaling a left turn toward you, you should:",
    "options": [
      "Speed up to pass first",
      "Be alert in case they turn early",
      "Assume they will wait"
    ],
    "answer": 1,
    "why": "Never assume; be prepared in case the left-turning driver misjudges and turns in front of you."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "You should check your mirrors:",
    "options": [
      "Only when parking",
      "Frequently while driving, especially before lane changes and stops",
      "Once before driving"
    ],
    "answer": 1,
    "why": "Check mirrors regularly and before slowing, stopping, or changing lanes."
  },
  {
    "cat": "Pedestrians",
    "q": "When you see a pedestrian using a guide dog, you should:",
    "options": [
      "Assume they can see you",
      "Honk to alert them",
      "Use extra caution and yield"
    ],
    "answer": 2,
    "why": "Yield and use extra caution; do not distract the guide dog with your horn."
  },
  {
    "cat": "Passing",
    "q": "When a large truck is passing you, you should:",
    "options": [
      "Stay in your lane and keep a steady speed",
      "Speed up",
      "Move toward the centerline"
    ],
    "answer": 0,
    "why": "Keep a steady speed and stay in your lane to let the truck complete its pass."
  },
  {
    "cat": "Pedestrians",
    "q": "If a vehicle ahead is stopped at a crosswalk, you should:",
    "options": [
      "Honk",
      "Pass it",
      "Stop too; pedestrians may be crossing"
    ],
    "answer": 2,
    "why": "Do not pass a vehicle stopped at a crosswalk; a pedestrian you cannot see may be crossing."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "Following too closely on the freeway is dangerous because:",
    "options": [
      "It is illegal only at night",
      "High speed leaves little time to react",
      "It saves fuel"
    ],
    "answer": 1,
    "why": "At freeway speeds, close following gives almost no time to react to sudden braking."
  },
  {
    "cat": "Passing",
    "q": "Before passing, you should:",
    "options": [
      "Check oncoming traffic and your blind spot",
      "Turn on your high beams",
      "Just sound your horn"
    ],
    "answer": 0,
    "why": "Check for oncoming traffic, signal, and check your blind spot before pulling out to pass."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "The minimum liability insurance must cover at least:",
    "options": [
      "$15,000 for injury/death of one person",
      "$5,000 per person injury",
      "$50,000 property"
    ],
    "answer": 0,
    "why": "Minimum coverage is $15,000 for one person's injury/death, $30,000 for more than one, and $5,000 property damage."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "For drivers on DUI probation, the BAC limit is:",
    "options": [
      "0.08%",
      "0.05%",
      "0.01%"
    ],
    "answer": 2,
    "why": "Drivers on DUI probation are held to a 0.01% BAC limit."
  },
  {
    "cat": "Passing",
    "q": "When you are passing a bicyclist, you should:",
    "options": [
      "Pass closely to save time",
      "Honk continuously",
      "Give at least 3 feet of clearance"
    ],
    "answer": 2,
    "why": "California requires at least 3 feet of clearance when passing a bicyclist (more at higher speeds)."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "Emergency vehicles with sirens and lights:",
    "options": [
      "Only have the right-of-way at red lights",
      "Always have the right-of-way",
      "Must wait for you"
    ],
    "answer": 1,
    "why": "You must yield to emergency vehicles using sirens and/or flashing lights and pull to the right edge of the road."
  },
  {
    "cat": "Freeway Driving",
    "q": "If you miss your exit on the freeway, you should:",
    "options": [
      "Go to the next exit",
      "Back up to it",
      "Stop on the shoulder"
    ],
    "answer": 0,
    "why": "Never back up or stop; continue to the next exit and turn around."
  },
  {
    "cat": "Turns & Signals",
    "q": "When turning left, you must yield to:",
    "options": [
      "No one with a green light",
      "Following traffic",
      "Oncoming vehicles and pedestrians"
    ],
    "answer": 2,
    "why": "Left-turning drivers yield to oncoming vehicles and to pedestrians in the crosswalk."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If your vehicle goes off the pavement onto the shoulder, you should:",
    "options": [
      "Jerk it back quickly",
      "Ease off the gas and steer back gently when slowed",
      "Brake hard"
    ],
    "answer": 1,
    "why": "Slow down gradually, then steer back onto the pavement gently to avoid losing control."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "To signal an emergency stop on a highway, you can:",
    "options": [
      "Turn on your emergency flashers",
      "Use your turn signal",
      "Honk repeatedly"
    ],
    "answer": 0,
    "why": "Use emergency flashers to warn others when you must stop unexpectedly."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "Following distance should be increased when:",
    "options": [
      "It is raining, dark, or you are behind a large vehicle",
      "Traffic is light",
      "The road is dry"
    ],
    "answer": 0,
    "why": "Increase distance in rain, darkness, fog, or behind vehicles that block your view."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "Orange road signs indicate:",
    "options": [
      "Recreation areas",
      "Speed limits",
      "Construction or maintenance zones"
    ],
    "answer": 2,
    "why": "Orange signs warn of construction and maintenance work zones."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "Driving in another vehicle's blind spot is:",
    "options": [
      "Required when passing",
      "Unsafe; you should pass through it quickly",
      "Fine if you signal"
    ],
    "answer": 1,
    "why": "Avoid lingering in another vehicle's blind spot; either drop back or pass through it."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "When you must cross railroad tracks and cannot see 400 feet down the tracks, the speed limit is:",
    "options": [
      "20 mph",
      "25 mph",
      "15 mph"
    ],
    "answer": 2,
    "why": "At an uncontrolled crossing where visibility is under 400 feet, the limit is 15 mph."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "California law requires headlights on when:",
    "options": [
      "You are parked",
      "It is sunny",
      "Wipers are in continuous use due to weather"
    ],
    "answer": 2,
    "why": "When weather requires continuous wiper use, your headlights must be on."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "You may cross double yellow lines to:",
    "options": [
      "Make a U-turn anywhere",
      "Pass a slow vehicle",
      "Turn left into or out of a driveway when safe"
    ],
    "answer": 2,
    "why": "You may cross double yellow lines only to turn left into or out of a driveway or private road, when safe."
  },
  {
    "cat": "Parking",
    "q": "When parallel parking, after you are parked your wheels should be:",
    "options": [
      "Two feet from the curb",
      "Within 18 inches of the curb",
      "Touching the curb"
    ],
    "answer": 1,
    "why": "Final position should be within 18 inches of the curb."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "Near a senior center or where blind pedestrians may cross, you should:",
    "options": [
      "Maintain the posted speed",
      "Honk to warn pedestrians",
      "Slow down and be especially cautious"
    ],
    "answer": 2,
    "why": "Slow down and use extra caution near senior centers and locations where pedestrians with disabilities may cross."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "At a green arrow turn signal, you:",
    "options": [
      "Must yield to oncoming traffic",
      "Have a protected turn",
      "Must still stop first"
    ],
    "answer": 1,
    "why": "A green arrow gives a protected turn; oncoming traffic faces a red light."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A green arrow pointing left means:",
    "options": [
      "Stop before turning",
      "You may turn left and oncoming traffic is stopped",
      "Yield to oncoming traffic"
    ],
    "answer": 1,
    "why": "A green left arrow is a protected turn; oncoming traffic has a red light."
  },
  {
    "cat": "School Buses & Zones",
    "q": "Children getting off a school bus may:",
    "options": [
      "Wait for traffic",
      "Cross unpredictably in front of the bus",
      "Always use crosswalks"
    ],
    "answer": 1,
    "why": "Children may cross in front of the bus unexpectedly, so remain fully stopped until it is safe."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If your brakes fail, you should first:",
    "options": [
      "Turn off the engine",
      "Pump the brake pedal to try to build pressure",
      "Jump out"
    ],
    "answer": 1,
    "why": "Pump the pedal to try to restore pressure, then use the parking brake gradually and downshift."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A solid yellow traffic light means:",
    "options": [
      "Yield to cross traffic",
      "The light is about to turn red; stop if safe",
      "Speed up to clear the intersection"
    ],
    "answer": 1,
    "why": "A steady yellow warns the light is about to turn red; stop if you can do so safely."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Fatigue affects driving:",
    "options": [
      "Similarly to alcohol, slowing reactions",
      "Less than alcohol always",
      "Not at all"
    ],
    "answer": 0,
    "why": "Drowsy driving impairs reaction time and judgment much like alcohol."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A red traffic signal light means:",
    "options": [
      "Stop, then go if clear",
      "Stop and remain stopped until it turns green",
      "Slow down and proceed"
    ],
    "answer": 1,
    "why": "A steady red means stop and stay stopped until the light turns green (a right turn on red is allowed when safe and not prohibited)."
  },
  {
    "cat": "Weather & Visibility",
    "q": "In a dust storm or blowing dust that reduces visibility, you should slow down and turn on your:",
    "options": [
      "Headlights",
      "Interior lights",
      "Parking lights"
    ],
    "answer": 0,
    "why": "Turn on your headlights and slow down so others can see you in reduced visibility."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "Driving slower than the flow of traffic is:",
    "options": [
      "Dangerous because it can block traffic",
      "Required in the right lane",
      "Always the safest choice"
    ],
    "answer": 0,
    "why": "Driving much slower than surrounding traffic can be dangerous and may block the normal flow of vehicles."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A triangle-shaped sign pointing down means:",
    "options": [
      "Stop",
      "No passing",
      "Yield"
    ],
    "answer": 2,
    "why": "A downward-pointing triangle is a YIELD sign."
  },
  {
    "cat": "Parking",
    "q": "You may not park within ____ of a crosswalk at a corner where the curb is red.",
    "options": [
      "20 feet",
      "The red zone limits",
      "Any distance is fine"
    ],
    "answer": 1,
    "why": "Park outside marked red zones; never block crosswalks or intersections."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "You must show proof of insurance:",
    "options": [
      "Only when buying a car",
      "Never",
      "When registering and when asked by police or after a crash"
    ],
    "answer": 2,
    "why": "Show proof of insurance at registration, traffic stops, and after collisions."
  },
  {
    "cat": "Turns & Signals",
    "q": "When you cancel a turn signal that did not turn off automatically, you should:",
    "options": [
      "Leave it on",
      "Turn it off manually",
      "Use hazard lights instead"
    ],
    "answer": 1,
    "why": "Turn off a signal that does not self-cancel so other drivers are not misled."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "You may legally block an intersection:",
    "options": [
      "When you entered on a green light",
      "During rush hour",
      "Under no circumstances"
    ],
    "answer": 2,
    "why": "You may never block an intersection, even on a green light, if there is not room to clear the far side."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "A driver license is a:",
    "options": [
      "Privilege that can be suspended or revoked",
      "Permanent document",
      "Right that cannot be revoked"
    ],
    "answer": 0,
    "why": "Driving is a privilege the state can suspend or revoke for cause."
  },
  {
    "cat": "School Buses & Zones",
    "q": "When children are near a school, you should:",
    "options": [
      "Honk to alert them",
      "Maintain speed",
      "Slow down and be ready to stop"
    ],
    "answer": 2,
    "why": "Slow down and stay alert; children can be unpredictable near schools."
  },
  {
    "cat": "Parking",
    "q": "When parking downhill next to a curb, turn your front wheels:",
    "options": [
      "Toward the curb (right)",
      "Away from the curb",
      "Straight ahead"
    ],
    "answer": 0,
    "why": "Downhill, turn the front wheels toward the curb so a rolling car is stopped by the curb."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "A safe driver adjusts speed and position to:",
    "options": [
      "Block others",
      "Keep space and visibility around the vehicle",
      "Show off"
    ],
    "answer": 1,
    "why": "Manage your speed and lane position to maintain space and a clear view."
  },
  {
    "cat": "Freeway Driving",
    "q": "When traffic is merging onto the freeway ahead of you, you should:",
    "options": [
      "Brake suddenly",
      "Adjust your speed or move over to let them merge",
      "Speed up to prevent them entering"
    ],
    "answer": 1,
    "why": "Help merging drivers by adjusting speed or changing lanes when safe."
  },
  {
    "cat": "School Buses & Zones",
    "q": "On a divided highway, when a school bus on the opposite side stops with red lights flashing, you:",
    "options": [
      "Must slow to 15 mph",
      "Must stop",
      "Need not stop if a barrier or median separates you"
    ],
    "answer": 2,
    "why": "On a divided highway with a median or barrier, oncoming traffic need not stop for a school bus on the other side."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "If you must take an important call while driving, you should:",
    "options": [
      "Drive slower and talk",
      "Pull over to a safe place",
      "Hold the phone"
    ],
    "answer": 1,
    "why": "Pull over to a safe location to handle a call that needs your attention."
  },
  {
    "cat": "Railroad Crossings",
    "q": "It is illegal to pass another vehicle within ____ of a railroad crossing.",
    "options": [
      "50 feet",
      "200 feet",
      "100 feet"
    ],
    "answer": 2,
    "why": "Do not pass within 100 feet of a railroad crossing."
  },
  {
    "cat": "Weather & Visibility",
    "q": "If you start to hydroplane, you should:",
    "options": [
      "Ease off the gas and steer straight",
      "Accelerate",
      "Brake hard"
    ],
    "answer": 0,
    "why": "Ease off the accelerator, keep the wheel straight, and avoid braking hard until you regain traction."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "If you have a green light but traffic ahead is blocking the intersection, you should:",
    "options": [
      "Enter and wait inside it",
      "Go around through another lane",
      "Stay out until you can fully clear it"
    ],
    "answer": 2,
    "why": "Do not enter an intersection until you can completely clear it, even with a green light."
  },
  {
    "cat": "Railroad Crossings",
    "q": "Before crossing tracks, you should make sure:",
    "options": [
      "There is room on the far side to fully clear them",
      "The light is green",
      "Another car goes first"
    ],
    "answer": 0,
    "why": "Cross only when you can completely clear the tracks; do not get trapped on them."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "A double solid white line means:",
    "options": [
      "You may cross to change lanes",
      "You may not cross; no lane changes",
      "It marks opposing traffic"
    ],
    "answer": 1,
    "why": "Double solid white lines prohibit lane changes across them."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "The only thing that sobers up a person who has been drinking is:",
    "options": [
      "Coffee",
      "Time",
      "A cold shower"
    ],
    "answer": 1,
    "why": "Only time allows the body to remove alcohol; coffee and showers do not speed it up."
  },
  {
    "cat": "Parking",
    "q": "A red painted curb means:",
    "options": [
      "No stopping, standing, or parking",
      "Loading zone",
      "Passenger loading only"
    ],
    "answer": 0,
    "why": "Red curbs mean no stopping, standing, or parking (buses may stop where marked)."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "Children under 13 should ride:",
    "options": [
      "In the front seat",
      "In the back seat whenever possible",
      "Anywhere"
    ],
    "answer": 1,
    "why": "It is recommended that children under 13 ride in the back seat for safety."
  },
  {
    "cat": "Passing",
    "q": "You should complete your pass:",
    "options": [
      "While in their blind spot",
      "As slowly as possible",
      "Promptly and not linger beside the other vehicle"
    ],
    "answer": 2,
    "why": "Complete a pass promptly; lingering alongside leaves you in a blind spot and prolongs risk."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "If you can't see a truck's side mirrors, the driver:",
    "options": [
      "Can still see you",
      "Will move over",
      "Cannot see you"
    ],
    "answer": 2,
    "why": "If you cannot see the truck's mirrors, the driver cannot see you—stay out of that blind spot."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "Unless otherwise posted, the speed limit within 500 to 1,000 feet of a school while children are outside is:",
    "options": [
      "25 mph",
      "35 mph",
      "15 mph"
    ],
    "answer": 0,
    "why": "It is 25 mph within 500-1,000 feet of a school while children are present, and as low as 15 mph closer in."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "A 3-second following distance should be increased to ____ in rain.",
    "options": [
      "1 second",
      "Still 3 seconds",
      "4 or more seconds"
    ],
    "answer": 2,
    "why": "Increase to 4 or more seconds in rain and even more in snow or ice."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "Driving with only parking lights at night is:",
    "options": [
      "Brighter than headlights",
      "Not a substitute for headlights",
      "Legal"
    ],
    "answer": 1,
    "why": "Parking lights do not replace headlights; use headlights for driving in the dark."
  },
  {
    "cat": "Freeway Driving",
    "q": "When you first enter the freeway, you should:",
    "options": [
      "Immediately move to the far left",
      "Stop and look",
      "Stay in the rightmost lane until you adjust to speed"
    ],
    "answer": 2,
    "why": "After merging, stay in the right lane briefly to get used to the speed before moving left."
  },
  {
    "cat": "Railroad Crossings",
    "q": "A crossbuck sign (X-shaped) at a railroad crossing means:",
    "options": [
      "Yield to trains; a crossing is here",
      "Stop",
      "No trains run here"
    ],
    "answer": 0,
    "why": "A crossbuck functions like a yield sign; yield to any approaching train."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "A two-way left turn lane (center lane marked with yellow lines) is used for:",
    "options": [
      "Left turns from either direction",
      "High-speed travel",
      "Passing"
    ],
    "answer": 0,
    "why": "The center two-way left-turn lane is only for making left turns (or U-turns where legal), not for through travel or passing."
  },
  {
    "cat": "Weather & Visibility",
    "q": "After driving through deep water, you should:",
    "options": [
      "Test your brakes gently to dry them",
      "Drive normally",
      "Stop immediately"
    ],
    "answer": 0,
    "why": "Tap the brakes gently after deep water to dry them and restore stopping power."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "Adjusting your mirrors before driving helps:",
    "options": [
      "Increase speed",
      "Save fuel",
      "Reduce blind spots and improve awareness"
    ],
    "answer": 2,
    "why": "Properly set mirrors widen your view and reduce blind spots."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "If you are under 21 and caught with any measurable alcohol while driving, you can:",
    "options": [
      "Pay a small fine only",
      "Get a warning",
      "Lose your license"
    ],
    "answer": 2,
    "why": "Under zero tolerance, an under-21 driver with measurable alcohol faces license suspension."
  },
  {
    "cat": "Railroad Crossings",
    "q": "At a railroad crossing without gates or signals where you cannot see 400 feet down the track, the speed limit is:",
    "options": [
      "35 mph",
      "15 mph",
      "25 mph"
    ],
    "answer": 1,
    "why": "When you cannot see 400 feet down the tracks, the limit is 15 mph."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "If you hit a parked car and cannot find the owner, you must:",
    "options": [
      "Wait one hour then leave",
      "Drive away",
      "Leave a note with your information"
    ],
    "answer": 2,
    "why": "Leave a note with your name, address, and circumstances, and report it if required."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "White lines separate:",
    "options": [
      "Lanes of traffic moving the same direction",
      "Parking from driving lanes only",
      "Opposing traffic"
    ],
    "answer": 0,
    "why": "White lines separate lanes of traffic traveling in the same direction."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "Communicating with other drivers is done by:",
    "options": [
      "Signals, brake lights, and lane position",
      "Flashing high beams aggressively",
      "Tailgating"
    ],
    "answer": 0,
    "why": "Use signals, brake lights, and lane position to communicate your intentions clearly."
  },
  {
    "cat": "Parking",
    "q": "You may not park within ____ of a railroad crossing.",
    "options": [
      "50 feet",
      "100 feet",
      "7.5 feet"
    ],
    "answer": 2,
    "why": "Do not park within 7.5 feet of the nearest rail at a railroad crossing."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "California's Financial Responsibility Law requires drivers to:",
    "options": [
      "Carry cash",
      "Have liability insurance or other proof of financial responsibility",
      "Own their car"
    ],
    "answer": 1,
    "why": "Drivers must maintain liability insurance or other proof of financial responsibility."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "You must notify the DMV within 5 days if you:",
    "options": [
      "Sell or transfer your vehicle",
      "Change jobs",
      "Get new glasses"
    ],
    "answer": 0,
    "why": "Notify the DMV within 5 days of selling or transferring a vehicle."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "The three main types of distraction are:",
    "options": [
      "Loud, bright, and fast",
      "Visual, manual, and cognitive",
      "Phone, food, and music"
    ],
    "answer": 1,
    "why": "Distractions are visual (eyes), manual (hands), and cognitive (mind off the task)."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "An \"out\" or escape path is:",
    "options": [
      "A type of exit ramp",
      "A place to speed up",
      "Space you keep open to maneuver if needed"
    ],
    "answer": 2,
    "why": "Maintain space around your vehicle so you have somewhere to go in an emergency."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "When a bicyclist signals a left turn, you should:",
    "options": [
      "Pass on the left",
      "Allow them to move and turn",
      "Honk"
    ],
    "answer": 1,
    "why": "Give bicyclists room to move over and complete signaled turns."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "When following a large truck or in bad weather, you should:",
    "options": [
      "Reduce following distance",
      "Tailgate to draft",
      "Increase following distance"
    ],
    "answer": 2,
    "why": "Increase your following distance behind trucks and in poor conditions."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "Holding and using a handheld phone while driving is:",
    "options": [
      "Legal in slow traffic",
      "Legal",
      "Illegal for adult drivers"
    ],
    "answer": 2,
    "why": "Adult drivers may not hold and operate a handheld phone; it must be hands-free."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "On a steep downgrade, you should:",
    "options": [
      "Ride the brakes continuously",
      "Shift to a lower gear to control speed",
      "Coast in neutral"
    ],
    "answer": 1,
    "why": "Shifting to a lower gear lets the engine help control speed and prevents brake overheating on long downgrades."
  },
  {
    "cat": "School Buses & Zones",
    "q": "When a flashing 15 mph school sign is active, you should:",
    "options": [
      "Drive no faster than 15 mph",
      "Drive 25 mph",
      "Maintain the normal limit"
    ],
    "answer": 0,
    "why": "Obey the lower posted/flashing school-zone limit, such as 15 mph, when active."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "Throwing trash or cigarettes from your vehicle is:",
    "options": [
      "Fine on highways",
      "Allowed",
      "Illegal littering with fines"
    ],
    "answer": 2,
    "why": "Littering from a vehicle is illegal and carries significant fines."
  },
  {
    "cat": "Parking",
    "q": "Double parking (stopping alongside a parked vehicle) is:",
    "options": [
      "Allowed for deliveries",
      "Illegal",
      "Allowed briefly"
    ],
    "answer": 1,
    "why": "Double parking is illegal; it blocks traffic and the parked vehicle."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "If you are involved in a collision, you should exchange information with:",
    "options": [
      "The other driver(s) involved",
      "Witnesses only",
      "Only the police"
    ],
    "answer": 0,
    "why": "Exchange identification and insurance information with the other drivers involved."
  },
  {
    "cat": "Railroad Crossings",
    "q": "Which vehicles must always stop before crossing railroad tracks?",
    "options": [
      "All passenger cars",
      "Any vehicle weighing over 4,000 lbs",
      "Buses and trucks carrying hazardous materials"
    ],
    "answer": 2,
    "why": "Buses, school buses, and vehicles carrying hazardous-materials placards must stop at all railroad crossings."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "California's \"implied consent\" law means that by driving you agree to:",
    "options": [
      "Chemical testing if lawfully arrested for DUI",
      "Random searches",
      "Pay all tolls"
    ],
    "answer": 0,
    "why": "By driving, you consent to chemical testing if lawfully arrested for DUI; refusal carries penalties."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "Weaving in and out of traffic to gain speed:",
    "options": [
      "Is efficient",
      "Increases collision risk and is discouraged",
      "Is required in heavy traffic"
    ],
    "answer": 1,
    "why": "Frequent lane changes to gain position increase your collision risk and rarely save time."
  },
  {
    "cat": "Weather & Visibility",
    "q": "When the sun is low and glare is severe, the safest action is to:",
    "options": [
      "Slow down and increase following distance",
      "Tailgate the car ahead",
      "Use high beams"
    ],
    "answer": 0,
    "why": "Glare reduces visibility; slow down and leave more room."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "You are driving on a freeway posted for 65 mph and traffic is moving at 70 mph. You may legally drive:",
    "options": [
      "Between 65 and 70 mph",
      "70 mph to keep up with traffic",
      "No faster than 65 mph"
    ],
    "answer": 2,
    "why": "You may never legally exceed the posted maximum, even to keep pace with faster traffic."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A flashing yellow arrow means:",
    "options": [
      "Turn is permitted but you must yield to oncoming traffic",
      "Stop and wait",
      "Protected turn"
    ],
    "answer": 0,
    "why": "A flashing yellow arrow allows a turn after yielding to oncoming traffic and pedestrians."
  },
  {
    "cat": "Parking",
    "q": "Parking in a space marked for disabled persons without a placard is:",
    "options": [
      "Allowed briefly",
      "A minor issue",
      "Illegal and subject to fines"
    ],
    "answer": 2,
    "why": "Parking in a disabled space without proper placard or plates is illegal and heavily fined."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "A child outgrows a rear-facing seat when:",
    "options": [
      "They exceed the seat's height or weight limit (and are at least 2)",
      "They turn 1",
      "They can sit up"
    ],
    "answer": 0,
    "why": "Move to forward-facing only after the child exceeds the rear-facing seat's limits and is at least 2."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "Following an emergency vehicle closely or parking near a fire scene is:",
    "options": [
      "Encouraged",
      "Prohibited",
      "Helpful"
    ],
    "answer": 1,
    "why": "Do not follow within 300 feet of a responding emergency vehicle or block fire scenes."
  },
  {
    "cat": "Railroad Crossings",
    "q": "When approaching a railroad crossing with flashing red lights, you should:",
    "options": [
      "Drive around the gates if no train is visible",
      "Stop and wait until the lights stop and gates rise",
      "Slow down only"
    ],
    "answer": 1,
    "why": "Stop and wait until the warning lights stop flashing and any gates rise fully before proceeding."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "When selling your car, you should keep a record of the sale because:",
    "options": [
      "It is fun",
      "Of taxes only",
      "You remain responsible until transfer is recorded"
    ],
    "answer": 2,
    "why": "Filing a notice of transfer/release of liability protects you from later responsibility for the vehicle."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "For drivers under 21, the BAC limit is:",
    "options": [
      "0.01% (zero tolerance)",
      "0.05%",
      "0.08%"
    ],
    "answer": 0,
    "why": "California has a zero-tolerance law; drivers under 21 may not drive with a BAC of 0.01% or higher."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "The safest practice for cell phone use while driving is to:",
    "options": [
      "Answer quickly then hang up",
      "Hold the phone low",
      "Use a hands-free device and keep both hands on the wheel"
    ],
    "answer": 2,
    "why": "Use hands-free options and keep your hands on the wheel; better yet, avoid calls while driving."
  },
  {
    "cat": "Pedestrians",
    "q": "When you see a pedestrian about to step off the curb into a crosswalk, you should:",
    "options": [
      "Slow or stop to yield",
      "Honk and continue",
      "Speed up to pass first"
    ],
    "answer": 0,
    "why": "Slow or stop to allow the pedestrian to cross safely."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A diamond-shaped sign is used to:",
    "options": [
      "Show speed limits",
      "Mark a freeway exit",
      "Warn of hazards or changing conditions"
    ],
    "answer": 2,
    "why": "Diamond-shaped signs warn of hazards or changes in road conditions ahead."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "A vehicle's horn should be:",
    "options": [
      "Used constantly",
      "Disconnected",
      "Loud enough to be heard but used sparingly"
    ],
    "answer": 2,
    "why": "Keep your horn functional and use it only when needed to warn of danger."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "When involved in a crash on a busy road, you should turn on:",
    "options": [
      "High beams",
      "Interior lights",
      "Emergency flashers"
    ],
    "answer": 2,
    "why": "Use hazard flashers to warn approaching traffic of the crash scene."
  },
  {
    "cat": "Turns & Signals",
    "q": "Signaling early enough before a turn helps:",
    "options": [
      "Warn drivers and pedestrians of your intent",
      "You go faster",
      "Confuse other drivers"
    ],
    "answer": 0,
    "why": "Signaling early lets drivers, cyclists, and pedestrians anticipate your move."
  },
  {
    "cat": "Freeway Driving",
    "q": "When traffic allows, you should leave the freeway:",
    "options": [
      "From any lane",
      "By signaling and moving into the deceleration lane",
      "By braking hard in the lane"
    ],
    "answer": 1,
    "why": "Signal early and move into the deceleration/exit lane before slowing."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "Driving the wrong way on a one-way street:",
    "options": [
      "Is allowed at night",
      "Is fine if slow",
      "Is illegal and dangerous"
    ],
    "answer": 2,
    "why": "Never drive against the flow on a one-way street; it is illegal and hazardous."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "Programming a GPS while driving is:",
    "options": [
      "Required",
      "A dangerous distraction; set it before driving",
      "Safe"
    ],
    "answer": 1,
    "why": "Set navigation before you start; programming it while moving is a serious distraction."
  },
  {
    "cat": "Parking",
    "q": "Parking facing the wrong way against traffic is:",
    "options": [
      "Legal on quiet streets",
      "Illegal",
      "Allowed at night"
    ],
    "answer": 1,
    "why": "You must park in the direction of traffic, with the right wheels to the curb (on a two-way street)."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "The safest seat for a child is:",
    "options": [
      "The front passenger seat",
      "The back seat in an appropriate restraint",
      "The driver's lap"
    ],
    "answer": 1,
    "why": "The back seat with an age-appropriate restraint is safest for children."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "Bicyclists riding at night are required to have:",
    "options": [
      "Only a bell",
      "A front light and rear reflector",
      "Nothing"
    ],
    "answer": 1,
    "why": "Bicycles ridden at night must have a front light and rear reflector (and side/pedal reflectors)."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "When passing a bicyclist, you must give at least:",
    "options": [
      "10 feet",
      "3 feet of clearance",
      "1 foot"
    ],
    "answer": 1,
    "why": "California law requires at least 3 feet of clearance when passing a bicyclist."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "Organ donor designation on a license is:",
    "options": [
      "Only for adults over 65",
      "Voluntary",
      "Mandatory"
    ],
    "answer": 1,
    "why": "Registering as an organ donor on your license is voluntary."
  },
  {
    "cat": "Parking",
    "q": "When parking on a hill, after setting the parking brake you should also:",
    "options": [
      "Turn the wheels straight",
      "Leave it in neutral",
      "Leave it in park (automatic) or gear (manual)"
    ],
    "answer": 2,
    "why": "Leave an automatic in Park or a manual in gear, and turn the wheels appropriately, in addition to the parking brake."
  },
  {
    "cat": "School Buses & Zones",
    "q": "When a school bus stops with red lights flashing on a two-lane road, drivers in both directions must:",
    "options": [
      "Slow to 25 mph",
      "Pass on the left",
      "Stop until the lights stop flashing"
    ],
    "answer": 2,
    "why": "On an undivided road, traffic in both directions must stop while a school bus shows flashing red lights."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "If a friend is too impaired to drive, you should:",
    "options": [
      "Let them drive carefully",
      "Give them coffee and let them go",
      "Arrange another ride for them"
    ],
    "answer": 2,
    "why": "Help an impaired friend find a safe ride; do not let them drive."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "A DUI on your record can affect:",
    "options": [
      "Insurance rates, employment, and your license",
      "Nothing",
      "Only your driving"
    ],
    "answer": 0,
    "why": "A DUI can raise insurance rates and affect employment in addition to license penalties."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "If a seat belt is damaged or frayed, you should:",
    "options": [
      "Have it repaired or replaced",
      "Remove it",
      "Use it anyway"
    ],
    "answer": 0,
    "why": "Repair or replace damaged belts so they protect you in a crash."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If you are stuck on railroad tracks with a train coming, you should:",
    "options": [
      "Get out and move away toward the train at an angle",
      "Push the car",
      "Stay in the car"
    ],
    "answer": 0,
    "why": "Leave the vehicle immediately and move away from the tracks at an angle toward the oncoming train."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If your car catches fire, you should:",
    "options": [
      "Pull over, turn off the engine, and get everyone out",
      "Drive to a station",
      "Open the hood quickly"
    ],
    "answer": 0,
    "why": "Stop, turn off the engine, get everyone away from the vehicle, and call for help."
  },
  {
    "cat": "Parking",
    "q": "It is illegal to park your vehicle:",
    "options": [
      "On a wide shoulder",
      "In a bicycle lane",
      "In a marked stall"
    ],
    "answer": 1,
    "why": "Parking in a bike lane is illegal except where specifically permitted."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "Your brake lights warn following drivers that you are:",
    "options": [
      "Slowing or stopping",
      "Turning",
      "Speeding up"
    ],
    "answer": 0,
    "why": "Brake lights tell drivers behind you that you are slowing or stopping."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "California's \"Basic Speed Law\" says you should:",
    "options": [
      "Always drive 5 mph below the limit",
      "Never drive faster than is safe for current conditions",
      "Never exceed posted limits under any circumstance"
    ],
    "answer": 1,
    "why": "The Basic Speed Law means you may never drive faster than is safe for current conditions, regardless of the posted limit."
  },
  {
    "cat": "Pedestrians",
    "q": "Pedestrians who are intoxicated, elderly, or distracted may:",
    "options": [
      "Behave unpredictably; stay alert",
      "Stay on the sidewalk",
      "Always follow the rules"
    ],
    "answer": 0,
    "why": "Be especially watchful, as some pedestrians may not behave predictably."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "When passing a bicyclist on a narrow road, the safest action is to:",
    "options": [
      "Drive close to hurry them",
      "Wait for a safe gap, then pass with room",
      "Pass immediately"
    ],
    "answer": 1,
    "why": "Wait for a safe opportunity and give the cyclist plenty of room when passing."
  },
  {
    "cat": "Weather & Visibility",
    "q": "When driving in fog, you should use your:",
    "options": [
      "Low beams",
      "Parking lights only",
      "High beams"
    ],
    "answer": 0,
    "why": "Use low beams in fog; high beams reflect off the fog and reduce visibility."
  },
  {
    "cat": "School Buses & Zones",
    "q": "A school bus displaying a stop-arm sign means:",
    "options": [
      "Stop and wait",
      "Pass with caution",
      "Slow to 15 mph"
    ],
    "answer": 0,
    "why": "An extended stop arm means stop and wait until it retracts and lights stop flashing."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A \"Do Not Enter\" sign means:",
    "options": [
      "Do not enter; wrong way",
      "You may enter cautiously",
      "Yield before entering"
    ],
    "answer": 0,
    "why": "Do Not Enter means you must not drive past it; you are facing traffic the wrong way."
  },
  {
    "cat": "Weather & Visibility",
    "q": "Wet brakes after rain or a puddle may:",
    "options": [
      "Pull to one side or be less effective",
      "Lock up",
      "Work better"
    ],
    "answer": 0,
    "why": "Wet brakes can be weak or pull unevenly; dry them by braking gently."
  },
  {
    "cat": "Weather & Visibility",
    "q": "When driving in heavy rain, you should:",
    "options": [
      "Use cruise control",
      "Use high beams",
      "Slow down and increase following distance"
    ],
    "answer": 2,
    "why": "Slow down, increase following distance, and avoid cruise control to reduce hydroplaning risk."
  },
  {
    "cat": "Pedestrians",
    "q": "Honking your horn at a pedestrian who is blind:",
    "options": [
      "Is required",
      "Can be dangerous and confusing",
      "Is helpful"
    ],
    "answer": 1,
    "why": "Honking can startle or confuse a blind pedestrian; yield quietly instead."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "Carrying emergency equipment like flares or a reflective triangle helps you:",
    "options": [
      "Drive faster",
      "Warn other drivers if you break down",
      "Avoid tickets"
    ],
    "answer": 1,
    "why": "Warning devices alert other drivers to your disabled vehicle and improve safety."
  },
  {
    "cat": "Pedestrians",
    "q": "If you cannot see whether a stopped bus or truck is hiding a pedestrian, you should:",
    "options": [
      "Pass quickly",
      "Slow down and be ready to stop",
      "Honk"
    ],
    "answer": 1,
    "why": "Slow down; a pedestrian may step out from behind a stopped vehicle you cannot see around."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "At a four-way stop, the right-of-way goes to:",
    "options": [
      "The vehicle that arrives first",
      "The larger vehicle",
      "The vehicle on the left"
    ],
    "answer": 0,
    "why": "The first vehicle to arrive and stop has the right-of-way; if two arrive together, the one on the right goes first."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "When you are about to turn right and a bicyclist is going straight on your right, you should:",
    "options": [
      "Turn in front of them",
      "Yield and let the cyclist proceed",
      "Speed up"
    ],
    "answer": 1,
    "why": "Yield to a through bicyclist before turning right across their path."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "When the road is wet, you should reduce your speed by about:",
    "options": [
      "10 mph",
      "Half or more in heavy conditions",
      "5 mph"
    ],
    "answer": 0,
    "why": "Reduce by roughly 5-10 mph on wet roads, and by half or more in snow or ice."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "The space cushion is:",
    "options": [
      "Following distance only",
      "The distance you keep around your car",
      "The seat padding"
    ],
    "answer": 1,
    "why": "A space cushion is the buffer of space you maintain on all sides of your vehicle."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "When making a left turn from a two-way street, you should turn into:",
    "options": [
      "Any open lane",
      "The lane just to the right of the center line",
      "The far right lane"
    ],
    "answer": 1,
    "why": "Turn left into the lane just to the right of the center line of the street you enter."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "Wearing a seat belt:",
    "options": [
      "Increases injury risk",
      "Only matters at high speed",
      "Greatly reduces injury and death in crashes"
    ],
    "answer": 2,
    "why": "Seat belts significantly reduce the risk of injury and death in collisions."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "Blind spots are best checked by:",
    "options": [
      "Honking",
      "Looking only in mirrors",
      "Turning your head to look over your shoulder"
    ],
    "answer": 2,
    "why": "Mirrors don't show blind spots; turn your head and look before changing lanes."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "To measure following distance, you can:",
    "options": [
      "Guess by feel",
      "Use your odometer",
      "Count seconds as the car ahead passes a marker"
    ],
    "answer": 2,
    "why": "Pick a fixed object; when the car ahead passes it, count the seconds until you reach it."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "A salvaged or rebuilt title means the vehicle:",
    "options": [
      "Is brand new",
      "Cannot be registered",
      "Was previously badly damaged"
    ],
    "answer": 2,
    "why": "A salvage/rebuilt title indicates prior major damage; such vehicles can be registered after inspection."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "You must notify the DMV of an address change within:",
    "options": [
      "60 days",
      "30 days",
      "10 days"
    ],
    "answer": 2,
    "why": "Report a change of address to the DMV within 10 days."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "At an intersection without stop signs or signals, you should:",
    "options": [
      "Yield to vehicles already in the intersection and to the right",
      "Speed up to get through",
      "Always go first"
    ],
    "answer": 0,
    "why": "Yield to any vehicle already in the intersection and, if arriving together, to the vehicle on your right."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "The maximum speed limit on most California freeways is:",
    "options": [
      "70 mph",
      "55 mph",
      "65 mph"
    ],
    "answer": 2,
    "why": "65 mph is the maximum on most freeways; certain rural freeways are posted at 70 mph."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "Driving without a valid license is:",
    "options": [
      "Allowed near home",
      "Illegal and subject to penalties",
      "A minor issue"
    ],
    "answer": 1,
    "why": "Operating a vehicle without a valid license is illegal."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "The areas around a truck where the driver can't see are called:",
    "options": [
      "Safe zones",
      "No-Zones (blind spots)",
      "Buffer zones"
    ],
    "answer": 1,
    "why": "Trucks have large blind spots called No-Zones on the front, rear, and both sides."
  },
  {
    "cat": "Railroad Crossings",
    "q": "You should never stop your vehicle:",
    "options": [
      "In a parking lot",
      "On railroad tracks",
      "Near a school"
    ],
    "answer": 1,
    "why": "Never stop on railroad tracks; only cross when you have room to clear the tracks completely."
  },
  {
    "cat": "Railroad Crossings",
    "q": "When a train has passed, you should:",
    "options": [
      "Make sure no other train is coming on another track",
      "Speed across",
      "Proceed immediately"
    ],
    "answer": 0,
    "why": "After one train passes, check that another is not approaching on a second track before crossing."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "When stopping behind another vehicle at a light, you should leave:",
    "options": [
      "Two car lengths",
      "No space",
      "Enough space to see its rear tires touching the pavement"
    ],
    "answer": 2,
    "why": "Leave enough room to see the rear tires of the vehicle ahead, giving space to maneuver."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "When the DMV requires a vision test, it is to ensure you:",
    "options": [
      "Can see well enough to drive safely",
      "Like bright colors",
      "Can read fast"
    ],
    "answer": 0,
    "why": "Vision standards ensure you can see well enough to drive safely."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "A first DUI conviction can result in:",
    "options": [
      "Fines, license suspension, and possible jail",
      "Only a warning",
      "Nothing if no crash"
    ],
    "answer": 0,
    "why": "A first DUI can bring fines, license suspension, DUI school, and possible jail time."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "After a collision causing injury, you are required to:",
    "options": [
      "Leave the scene",
      "Stop and provide aid and information",
      "Move the cars first"
    ],
    "answer": 1,
    "why": "Stop, render reasonable aid, and exchange information; leaving the scene is a serious crime."
  },
  {
    "cat": "Railroad Crossings",
    "q": "When you must stop for a train, stop:",
    "options": [
      "At least 15 feet from the nearest rail",
      "As close to the rail as possible",
      "On the tracks"
    ],
    "answer": 0,
    "why": "Stop between 15 and 50 feet from the nearest rail when required to stop for a train."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A yellow X over a lane means:",
    "options": [
      "Carpool lane",
      "The lane is open",
      "The lane is closing; move out of it"
    ],
    "answer": 2,
    "why": "A steady yellow X means the lane signal is changing and you should move out of that lane."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "You should signal your intention to change lanes for at least:",
    "options": [
      "5 seconds",
      "10 seconds",
      "1 second"
    ],
    "answer": 0,
    "why": "Signal for about 5 seconds before changing lanes on a freeway so others can react."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "Drafting closely behind a vehicle to save fuel is:",
    "options": [
      "Dangerous and not recommended",
      "Smart",
      "Required in HOV lanes"
    ],
    "answer": 0,
    "why": "Drafting eliminates your reaction time and is unsafe."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "Bicyclists on the road:",
    "options": [
      "Must always ride on the sidewalk",
      "Have the same rights and duties as drivers",
      "Have no right to the lane"
    ],
    "answer": 1,
    "why": "Bicyclists generally have the same rights and responsibilities as motor vehicle drivers."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "It is illegal to spin your wheels or engage in exhibition of speed because:",
    "options": [
      "It is noisy only",
      "It is dangerous and unlawful",
      "It wastes fuel"
    ],
    "answer": 1,
    "why": "Exhibitions of speed and reckless maneuvers are illegal and dangerous."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "Bicyclists may legally:",
    "options": [
      "Ride with traffic and use the lane when needed",
      "Ignore traffic signals",
      "Ride against traffic"
    ],
    "answer": 0,
    "why": "Bicyclists must ride with traffic and obey signals; they may take the lane when conditions require."
  },
  {
    "cat": "Parking",
    "q": "A green painted curb means:",
    "options": [
      "Limited-time parking",
      "No parking",
      "Passenger loading"
    ],
    "answer": 0,
    "why": "Green curbs indicate parking is allowed for a limited time shown on a sign or stenciled on the curb."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "At a T-intersection without signs, the right-of-way belongs to:",
    "options": [
      "Whoever arrives first",
      "Traffic ending at the T",
      "Traffic on the through road"
    ],
    "answer": 2,
    "why": "Traffic on the through (continuing) road has the right-of-way over traffic ending at the T."
  },
  {
    "cat": "Freeway Driving",
    "q": "On a freeway, the leftmost lane is generally for:",
    "options": [
      "Exiting",
      "Passing and faster traffic",
      "Slow traffic"
    ],
    "answer": 1,
    "why": "Keep right except to pass; the left lane is for passing and faster traffic."
  },
  {
    "cat": "Turns & Signals",
    "q": "Hand signal for a right turn is:",
    "options": [
      "Arm bent upward at the elbow",
      "Arm pointing down",
      "Arm straight out"
    ],
    "answer": 0,
    "why": "Right turn: arm out and bent upward at the elbow, hand pointing up."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "A rear-facing car seat should not be placed:",
    "options": [
      "In the back seat",
      "In the center",
      "In front of an active airbag"
    ],
    "answer": 2,
    "why": "Never place a rear-facing seat in front of an active passenger airbag."
  },
  {
    "cat": "Parking",
    "q": "A yellow painted curb means:",
    "options": [
      "No parking ever",
      "Disabled parking",
      "Stop only long enough to load/unload"
    ],
    "answer": 2,
    "why": "Yellow curbs allow stopping only long enough to load or unload passengers or freight."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "On a multilane highway, slower traffic should generally use:",
    "options": [
      "Any lane",
      "The right lane",
      "The left lane"
    ],
    "answer": 1,
    "why": "Slower traffic should keep right; the left lanes are for passing and faster traffic."
  },
  {
    "cat": "Turns & Signals",
    "q": "Turning from the wrong lane:",
    "options": [
      "Is fine in light traffic",
      "Is acceptable if you signal",
      "Can cause a collision and is illegal"
    ],
    "answer": 2,
    "why": "Turning from the wrong lane is illegal and risks colliding with vehicles in the correct lane."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "When merging onto a freeway, the right-of-way generally belongs to:",
    "options": [
      "The faster vehicle",
      "Traffic already on the freeway",
      "The merging driver"
    ],
    "answer": 1,
    "why": "Merging traffic must yield to vehicles already traveling on the freeway."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "If you need to cross several lanes, you should:",
    "options": [
      "Wait for an empty highway",
      "Change one lane at a time",
      "Cross them all at once"
    ],
    "answer": 1,
    "why": "Change one lane at a time, signaling and checking before each move."
  },
  {
    "cat": "Turns & Signals",
    "q": "To turn left from a two-way street onto a two-way street, begin your turn from:",
    "options": [
      "The lane nearest the center line",
      "The far right lane",
      "Any lane"
    ],
    "answer": 0,
    "why": "Begin a left turn from the lane just to the right of the center line."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A round (circular) sign indicates:",
    "options": [
      "A railroad crossing ahead",
      "School zone",
      "A merge"
    ],
    "answer": 0,
    "why": "A round sign is a railroad-crossing warning placed before the tracks."
  },
  {
    "cat": "Parking",
    "q": "You may not stop, stand, or park:",
    "options": [
      "At a green curb during posted hours",
      "On a freeway except in an emergency",
      "In a metered space"
    ],
    "answer": 1,
    "why": "Stopping on a freeway is only allowed for emergencies, not for ordinary parking."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If you have a flat tire on the freeway, you should:",
    "options": [
      "Pull onto the shoulder away from traffic",
      "Change it in the lane",
      "Stop in the lane"
    ],
    "answer": 0,
    "why": "Move onto the shoulder as far from traffic as possible before dealing with a flat."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "Transporting an unrestrained animal in a way that interferes with driving is:",
    "options": [
      "Dangerous and can be illegal",
      "Required",
      "Safe"
    ],
    "answer": 0,
    "why": "An unrestrained animal can distract you and may be unlawful if it interferes with control."
  },
  {
    "cat": "School Buses & Zones",
    "q": "Passing a stopped school bus with flashing red lights is:",
    "options": [
      "Allowed on the left",
      "Allowed slowly",
      "Illegal and dangerous"
    ],
    "answer": 2,
    "why": "Passing a school bus displaying flashing red lights is illegal and endangers children."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "You may turn right on a red light:",
    "options": [
      "After stopping, if it is safe and not prohibited by a sign",
      "Only with a green arrow",
      "Never"
    ],
    "answer": 0,
    "why": "After a full stop, you may turn right on red when safe and no sign prohibits it."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "The SR-1 form is filed with:",
    "options": [
      "The police",
      "Your insurance only",
      "The DMV"
    ],
    "answer": 2,
    "why": "The SR-1 is a separate report filed with the DMV, in addition to any police or insurance report."
  },
  {
    "cat": "Pedestrians",
    "q": "At an intersection without signals or crosswalk lines:",
    "options": [
      "Pedestrians have no right-of-way",
      "Drivers always go first",
      "An unmarked crosswalk still exists; yield to pedestrians"
    ],
    "answer": 2,
    "why": "Intersections have unmarked crosswalks; yield to pedestrians crossing there."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "Daytime headlight use:",
    "options": [
      "Drains the battery while driving",
      "Is never allowed",
      "Can make your car more visible"
    ],
    "answer": 2,
    "why": "Headlights during the day can improve your visibility to others, especially in haze or rain."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "Driving with a load that obstructs your view or control is:",
    "options": [
      "Illegal",
      "Allowed if secured",
      "Fine on local roads"
    ],
    "answer": 0,
    "why": "It is illegal to drive with a load that blocks your view or interferes with control."
  },
  {
    "cat": "Passing",
    "q": "Passing on the right is permitted:",
    "options": [
      "Only on freeways",
      "On a road wide enough for two lanes in your direction, when safe",
      "Never"
    ],
    "answer": 1,
    "why": "You may pass on the right when there is room for two lanes in your direction and it is safe, but never off the paved road."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "Using a phone mounted for navigation is allowed if:",
    "options": [
      "It is mounted and operated with a single tap/swipe",
      "You hold it",
      "You type while driving"
    ],
    "answer": 0,
    "why": "A mounted phone may be operated with a single tap or swipe; manual typing/holding is not allowed."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "When two cars approach an uncontrolled intersection from different streets, the driver on the ____ should yield.",
    "options": [
      "Right",
      "Left",
      "Wider street"
    ],
    "answer": 1,
    "why": "The driver on the left yields to the driver on the right at an uncontrolled intersection."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Drugs that cause drowsiness (including some cold medicines) can:",
    "options": [
      "Have no driving effect",
      "Impair driving like alcohol",
      "Improve alertness"
    ],
    "answer": 1,
    "why": "Sedating medications can impair driving; read warning labels before driving."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "White rectangular signs are used for:",
    "options": [
      "Regulatory rules you must obey",
      "Guide/directional information",
      "Warnings"
    ],
    "answer": 0,
    "why": "White regulatory signs tell you the laws you must follow, such as speed limits and turn rules."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Refusing a chemical test after a DUI arrest can result in:",
    "options": [
      "A warning only",
      "License suspension and added penalties",
      "No penalty"
    ],
    "answer": 1,
    "why": "Refusing a required chemical test leads to license suspension and enhanced penalties."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "Trucks need ____ distance to stop than cars.",
    "options": [
      "Less",
      "The same",
      "More"
    ],
    "answer": 2,
    "why": "Loaded trucks take much longer to stop; never cut in front and brake."
  },
  {
    "cat": "Freeway Driving",
    "q": "Tailgating on the freeway is dangerous because:",
    "options": [
      "It is required in heavy traffic",
      "You have little time to react if traffic slows",
      "It saves fuel"
    ],
    "answer": 1,
    "why": "Following too closely at high speed leaves little reaction time if the vehicle ahead brakes."
  },
  {
    "cat": "Turns & Signals",
    "q": "Hand signal for a left turn is:",
    "options": [
      "Arm straight out",
      "Arm bent upward",
      "Arm bent downward"
    ],
    "answer": 0,
    "why": "Left turn: arm and hand extended straight out the driver's window."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "When a traffic signal is not working (dark) at an intersection, you should:",
    "options": [
      "Proceed without stopping",
      "Wait for police",
      "Treat it as a four-way stop"
    ],
    "answer": 2,
    "why": "Treat an intersection with a non-functioning signal as an all-way stop."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "Yellow lines separate:",
    "options": [
      "Traffic moving in the same direction",
      "Traffic moving in opposite directions",
      "Bike lanes from car lanes"
    ],
    "answer": 1,
    "why": "Yellow lines divide traffic flowing in opposite directions."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "On a two-lane road with a posted limit of 55 mph, you may drive that speed only if:",
    "options": [
      "There is no traffic",
      "It is daytime",
      "It is safe for current conditions"
    ],
    "answer": 2,
    "why": "A posted limit is a maximum for ideal conditions; the Basic Speed Law still requires a safe speed."
  },
  {
    "cat": "Railroad Crossings",
    "q": "Trains:",
    "options": [
      "Must yield to cars",
      "Can stop quickly",
      "Cannot stop quickly and have the right-of-way"
    ],
    "answer": 2,
    "why": "Trains cannot stop quickly and always have the right-of-way at crossings."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "At an uncontrolled intersection, you should:",
    "options": [
      "Maintain your speed",
      "Slow down and be ready to yield",
      "Assume you have the right-of-way"
    ],
    "answer": 1,
    "why": "With no signs or signals, slow down and be prepared to yield to vehicles already there or on your right."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "When stopping behind a truck on an upgrade, you should:",
    "options": [
      "Pass it",
      "Leave extra space in case it rolls back",
      "Stop right at its bumper"
    ],
    "answer": 1,
    "why": "Leave extra room behind a truck on a hill, as it may roll back slightly when starting."
  },
  {
    "cat": "Turns & Signals",
    "q": "A U-turn is illegal:",
    "options": [
      "On a residential street with clear visibility",
      "In a business district except at intersections, or where signs prohibit",
      "At any intersection with a signal"
    ],
    "answer": 1,
    "why": "U-turns are restricted in business districts (only at intersections or openings) and wherever signs prohibit them."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "A bike lane is marked by:",
    "options": [
      "Orange cones",
      "A yellow center line",
      "A solid white line and bicycle symbols"
    ],
    "answer": 2,
    "why": "Bike lanes are marked with a solid white line and bicycle markings."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "If you drive 10 mph faster than surrounding traffic, you:",
    "options": [
      "Reach your destination much sooner and safer",
      "Increase your chance of a collision",
      "Help reduce congestion"
    ],
    "answer": 1,
    "why": "Driving much faster than the flow of traffic increases your collision risk and rarely saves meaningful time."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "At an intersection, a motorcyclist's small size can make you:",
    "options": [
      "See them clearly",
      "Ignore them",
      "Overestimate their distance/speed"
    ],
    "answer": 2,
    "why": "A motorcycle's small size can make it seem farther away or slower than it is; judge carefully."
  },
  {
    "cat": "Pedestrians",
    "q": "When a pedestrian who is blind starts to cross with a white cane or guide dog, you must:",
    "options": [
      "Stop and let them cross",
      "Edge forward slowly",
      "Honk to warn them"
    ],
    "answer": 0,
    "why": "Always yield and stop for a pedestrian who is blind; do not honk near them."
  },
  {
    "cat": "Turns & Signals",
    "q": "A turn against a steady red arrow is:",
    "options": [
      "Allowed after stopping",
      "Allowed with caution",
      "Not allowed until the arrow changes"
    ],
    "answer": 2,
    "why": "You may not turn against a steady red arrow until it changes."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "The far-left lane on a freeway is intended mainly for:",
    "options": [
      "Exiting traffic",
      "Slower traffic",
      "Passing and faster-moving traffic"
    ],
    "answer": 2,
    "why": "The leftmost lane is for passing and faster-moving vehicles; move right when not passing."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Drinking alcohol while driving (open container) is:",
    "options": [
      "Allowed in slow traffic",
      "Illegal for the driver and generally for occupants",
      "Legal for passengers"
    ],
    "answer": 1,
    "why": "Open containers of alcohol are illegal in the passenger area of a moving vehicle."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "Crosswalk lines are usually painted:",
    "options": [
      "Red",
      "White",
      "Yellow"
    ],
    "answer": 1,
    "why": "Crosswalks are typically marked with white lines (yellow near some schools)."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "If two vehicles reach a four-way stop at the same time, who goes first?",
    "options": [
      "The driver on the left",
      "The driver on the right",
      "Whoever honks first"
    ],
    "answer": 1,
    "why": "When arriving simultaneously, the vehicle on the right has the right-of-way."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "When you approach an intersection with a yield sign, you must:",
    "options": [
      "Proceed without slowing",
      "Slow or stop to let traffic and pedestrians pass",
      "Always come to a full stop"
    ],
    "answer": 1,
    "why": "A yield sign requires you to slow, and stop if necessary, to let traffic and pedestrians go first."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "You may drive in a two-way left turn lane:",
    "options": [
      "For as long as you like",
      "Only briefly to prepare for or complete a left turn",
      "To pass slower cars"
    ],
    "answer": 1,
    "why": "Enter the center turn lane only shortly before your turn; it is not a travel or passing lane."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "When passing a school building or grounds with no fence and children outside, the limit (unless posted otherwise) is:",
    "options": [
      "15 mph",
      "35 mph",
      "25 mph"
    ],
    "answer": 2,
    "why": "It is 25 mph when passing a school where children are present."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "If a bicyclist is riding in the traffic lane because the right side is unsafe, you should:",
    "options": [
      "Force them right",
      "Honk and squeeze by",
      "Wait and pass with at least 3 feet when safe"
    ],
    "answer": 2,
    "why": "Be patient and pass only when you can give at least 3 feet of clearance safely."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "A driver opening a car door into a bike lane:",
    "options": [
      "Has the right-of-way",
      "Must check for bicyclists first",
      "Is never at fault"
    ],
    "answer": 1,
    "why": "Always check for approaching bicyclists before opening a door into a bike lane (\"dooring\")."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "For commercial drivers, the BAC limit is:",
    "options": [
      "0.04%",
      "0.10%",
      "0.08%"
    ],
    "answer": 0,
    "why": "Commercial drivers are limited to 0.04% BAC while operating a commercial vehicle."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A red X over a lane means:",
    "options": [
      "The lane is open",
      "Slow down only",
      "Do not drive in that lane"
    ],
    "answer": 2,
    "why": "A red X means the lane is closed to traffic in your direction; do not drive in it."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "A solid yellow line on your side of the center means:",
    "options": [
      "You may not pass",
      "The road is one-way",
      "You may pass when safe"
    ],
    "answer": 0,
    "why": "A solid yellow line on your side means passing is not allowed."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A red arrow signal means:",
    "options": [
      "Turn is permitted with caution",
      "Yield and turn",
      "Stop; no turn in that direction until it changes"
    ],
    "answer": 2,
    "why": "A red arrow means stop; you may not turn in that direction until the arrow changes."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "A flashing yellow traffic signal means:",
    "options": [
      "Stop completely",
      "Slow down and proceed with caution",
      "Yield to cross traffic and stop"
    ],
    "answer": 1,
    "why": "A flashing yellow light means slow down and cross the intersection carefully."
  },
  {
    "cat": "School Buses & Zones",
    "q": "In a school zone with children present, the speed limit (unless posted otherwise) is:",
    "options": [
      "35 mph",
      "25 mph",
      "15 mph"
    ],
    "answer": 1,
    "why": "School-zone speed is 25 mph when children are present unless a lower limit is posted."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "When a lane is marked with a left-turn-only arrow, you must:",
    "options": [
      "Go straight if you wish",
      "Yield and continue",
      "Turn left from that lane"
    ],
    "answer": 2,
    "why": "A turn-only arrow requires you to make that turn; you may not go straight from a turn-only lane."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "When entering a road from a driveway or alley, you must:",
    "options": [
      "Honk and proceed",
      "Yield to traffic and pedestrians",
      "Expect traffic to stop for you"
    ],
    "answer": 1,
    "why": "Drivers entering from driveways, alleys, or private roads must yield to traffic and pedestrians."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "Posted speed limits apply to:",
    "options": [
      "All conditions including rain and fog",
      "Nighttime driving only",
      "Ideal driving conditions"
    ],
    "answer": 2,
    "why": "Posted limits apply to ideal conditions; you must slow for rain, fog, traffic, or other hazards."
  },
  {
    "cat": "Pedestrians",
    "q": "There is no crosswalk and a pedestrian is crossing your lane ahead. You should:",
    "options": [
      "Stop and let them finish crossing",
      "Make eye contact and pass",
      "Slow down as you pass"
    ],
    "answer": 0,
    "why": "Stop and allow the pedestrian to finish crossing safely."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "If you hit a domestic animal, you should:",
    "options": [
      "Drive on",
      "Move it and leave",
      "Stop and try to find the owner or call for help"
    ],
    "answer": 2,
    "why": "Stop and try to locate the owner or notify authorities/humane society."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "If someone is tailgating you, you should:",
    "options": [
      "Brake hard to warn them",
      "Move over or slow gently to let them pass",
      "Speed up to escape"
    ],
    "answer": 1,
    "why": "Let a tailgater pass by changing lanes or easing off; do not brake-check them."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "When following a motorcycle, you should:",
    "options": [
      "Follow closely",
      "Tailgate to be seen",
      "Allow extra following distance"
    ],
    "answer": 2,
    "why": "Allow more following distance behind a motorcycle, which can stop quickly and is easily affected by road hazards."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "Changing lanes too quickly without checking can:",
    "options": [
      "Cause a collision with a vehicle in your blind spot",
      "Save time safely",
      "Improve traffic flow"
    ],
    "answer": 0,
    "why": "A quick lane change without a blind-spot check risks colliding with a vehicle you did not see."
  },
  {
    "cat": "Turns & Signals",
    "q": "To turn right from a one-way street onto a one-way street, start from:",
    "options": [
      "The far right lane",
      "Any lane",
      "The far left lane"
    ],
    "answer": 0,
    "why": "Make a right turn from the far right lane."
  },
  {
    "cat": "Weather & Visibility",
    "q": "Bright sun glare can be reduced by:",
    "options": [
      "Using your sun visor and sunglasses",
      "Closing your eyes briefly",
      "Speeding up"
    ],
    "answer": 0,
    "why": "Use your visor and sunglasses to handle glare; never close your eyes while driving."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "Trucks on a downgrade may:",
    "options": [
      "Stop suddenly",
      "Use lower gears and travel slower; give them room",
      "Speed up"
    ],
    "answer": 1,
    "why": "Trucks descend grades in low gear and may move slowly; be patient and keep distance."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "A person's BAC depends on:",
    "options": [
      "Only how much they drank",
      "Only body weight",
      "Amount, time, body weight, and food eaten"
    ],
    "answer": 2,
    "why": "BAC depends on the amount and rate of drinking, body weight, time, and food in the stomach."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "After any collision, you should first:",
    "options": [
      "Argue about fault",
      "Post on social media",
      "Check for injuries and safety"
    ],
    "answer": 2,
    "why": "Check for injuries and ensure the scene is safe before anything else."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "A large truck turning right onto a two-lane street:",
    "options": [
      "Turns from the left lane",
      "Stays in the right lane",
      "May have to swing wide to complete the turn"
    ],
    "answer": 2,
    "why": "Trucks often swing wide to turn; do not try to squeeze beside them on the turn side."
  },
  {
    "cat": "Passing",
    "q": "You may not pass a vehicle:",
    "options": [
      "On a multilane freeway",
      "At an intersection or railroad crossing",
      "On a straight road"
    ],
    "answer": 1,
    "why": "Do not pass at intersections, railroad crossings, or where signs prohibit it."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Driving while impaired by any drug, legal or illegal, is:",
    "options": [
      "Allowed with low doses",
      "A DUI offense",
      "Legal if prescribed"
    ],
    "answer": 1,
    "why": "Impairment from any drug, including legal ones, can result in a DUI."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "You must yield the right-of-way to a blind pedestrian:",
    "options": [
      "Only at marked crosswalks",
      "Whenever they are crossing or about to cross",
      "Only when a guide dog is present"
    ],
    "answer": 1,
    "why": "Always yield to a pedestrian who is blind or using a white cane or guide dog at any crossing."
  },
  {
    "cat": "Parking",
    "q": "A white painted curb means:",
    "options": [
      "No parking",
      "Loading or unloading passengers or mail",
      "Freight loading only"
    ],
    "answer": 1,
    "why": "White curbs are for loading and unloading passengers or mail."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "If your headlights suddenly fail at night, you should:",
    "options": [
      "Keep driving by streetlight",
      "Slow down, pull off the road, and use flashers",
      "Speed up to a lit area"
    ],
    "answer": 1,
    "why": "Slow down, pull off the road safely, and use hazard lights if your headlights fail."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "A \"minimum speed limit\" sign means you:",
    "options": [
      "May not drive below that speed unless conditions require it",
      "Can ignore it in good weather",
      "Must always drive that exact speed"
    ],
    "answer": 0,
    "why": "A minimum speed limit prohibits driving slower than posted unless conditions make it unsafe."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "If you are in a collision, you must show your driver license and provide:",
    "options": [
      "Your name, address, and insurance information",
      "Your phone password",
      "Your medical records"
    ],
    "answer": 0,
    "why": "Exchange your name, address, vehicle registration, and evidence of insurance."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "If a pedestrian is crossing against a red light or outside a crosswalk, you should:",
    "options": [
      "Still yield to avoid hitting them",
      "Hit your horn and proceed",
      "Speed past them"
    ],
    "answer": 0,
    "why": "Even when a pedestrian is crossing illegally, you must take care to avoid hitting them."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "With a Class C license, you may drive:",
    "options": [
      "A vehicle pulling two trailers",
      "Any 3-axle vehicle regardless of weight",
      "A normal passenger vehicle and light trucks within weight limits"
    ],
    "answer": 2,
    "why": "A Class C license covers most passenger vehicles and lighter trucks within set weight/trailer limits."
  },
  {
    "cat": "Railroad Crossings",
    "q": "Driving around lowered crossing gates is:",
    "options": [
      "Allowed if no train is seen",
      "Permitted in a hurry",
      "Extremely dangerous and illegal"
    ],
    "answer": 2,
    "why": "Never drive around lowered gates; it is illegal and deadly."
  },
  {
    "cat": "Parking",
    "q": "It is illegal to park:",
    "options": [
      "On a residential street at night",
      "Facing uphill",
      "In an intersection or crosswalk"
    ],
    "answer": 2,
    "why": "Never park in an intersection, crosswalk, or where it blocks traffic."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "When passing a large truck, you should:",
    "options": [
      "Linger beside it",
      "Pass promptly and not cut in too soon",
      "Pass on the right shoulder"
    ],
    "answer": 1,
    "why": "Pass quickly through the blind spot and return only when you can see the truck in your mirror."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "You should use low beams when following another vehicle within:",
    "options": [
      "300 feet",
      "100 feet",
      "1,000 feet"
    ],
    "answer": 0,
    "why": "Dim to low beams within 300 feet of a vehicle you are following."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "Texting while driving is:",
    "options": [
      "Legal at red lights",
      "Legal hands-free",
      "Illegal for all drivers"
    ],
    "answer": 2,
    "why": "Writing, sending, or reading text messages while driving is illegal for all drivers."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "You may not change lanes:",
    "options": [
      "Within an intersection",
      "On a straight highway",
      "When passing"
    ],
    "answer": 0,
    "why": "Avoid changing lanes within an intersection; complete the lane change before or after it."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "If you feel drowsy while driving, you should:",
    "options": [
      "Drive faster to arrive sooner",
      "Turn up the radio and continue",
      "Pull over and rest"
    ],
    "answer": 2,
    "why": "Stop and rest; tricks like loud music do not overcome real fatigue."
  },
  {
    "cat": "Turns & Signals",
    "q": "When two turn lanes are available for a left turn, you should:",
    "options": [
      "Turn into any lane",
      "Switch lanes mid-turn",
      "Stay in your lane throughout the turn"
    ],
    "answer": 2,
    "why": "Stay in your chosen lane through the entire turn; do not change lanes while turning."
  },
  {
    "cat": "Passing",
    "q": "If oncoming traffic appears while you are passing, you should:",
    "options": [
      "Not start the pass if there is any doubt",
      "Continue and hope it clears",
      "Speed up dramatically"
    ],
    "answer": 0,
    "why": "If there is any doubt about completing the pass safely before oncoming traffic arrives, do not pass."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "Defensive drivers assume that other drivers:",
    "options": [
      "May make mistakes, so they stay alert",
      "Always do the right thing",
      "Will yield to them"
    ],
    "answer": 0,
    "why": "Expect that others may err and be prepared to respond safely."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "Failing to file a required SR-1 can result in:",
    "options": [
      "Nothing",
      "Suspension of your driver license",
      "A free pass"
    ],
    "answer": 1,
    "why": "Failure to file a required SR-1 can lead to suspension of your driving privilege."
  },
  {
    "cat": "Weather & Visibility",
    "q": "Black ice is dangerous because it:",
    "options": [
      "Is easy to see",
      "Only forms in deserts",
      "Is nearly invisible on the road"
    ],
    "answer": 2,
    "why": "Black ice is a thin, nearly invisible layer of ice that can cause sudden loss of control."
  },
  {
    "cat": "Weather & Visibility",
    "q": "When driving on ice or packed snow, you should:",
    "options": [
      "Drive normally",
      "Reduce speed greatly and avoid sudden moves",
      "Brake firmly"
    ],
    "answer": 1,
    "why": "Slow way down and make gentle steering, braking, and acceleration inputs on ice or snow."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "After passing a vehicle, you should return to the right lane when:",
    "options": [
      "Only at the next exit",
      "Immediately after passing the front bumper",
      "You can see the passed vehicle in your mirror with space"
    ],
    "answer": 2,
    "why": "Return only when you can see the passed vehicle in your rearview mirror, leaving safe space."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "The best way to avoid phone distraction is to:",
    "options": [
      "Silence it or use Do Not Disturb while driving",
      "Keep it in your lap",
      "Answer every call"
    ],
    "answer": 0,
    "why": "Silence notifications or use a driving Do Not Disturb mode to avoid temptation."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "When children, elderly people, or animals are near the roadway, you should:",
    "options": [
      "Honk to clear them",
      "Maintain speed",
      "Reduce speed and be ready to stop"
    ],
    "answer": 2,
    "why": "Slow down and be prepared to stop for vulnerable road users."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A sign reading \"Speed Limit 65\" is what kind of sign?",
    "options": [
      "Warning",
      "Guide",
      "Regulatory"
    ],
    "answer": 2,
    "why": "Speed limit signs are regulatory; you must obey them."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "A solid yellow line next to a broken yellow line means:",
    "options": [
      "Only the side next to the solid line may pass",
      "Both directions may pass",
      "Only the side next to the broken line may pass"
    ],
    "answer": 2,
    "why": "Drivers next to the broken line may pass; drivers next to the solid line may not."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "Tailgating (following too closely):",
    "options": [
      "Improves visibility",
      "Increases your chance of a rear-end collision",
      "Saves time safely"
    ],
    "answer": 1,
    "why": "Tailgating leaves too little reaction time and is a leading cause of rear-end crashes."
  },
  {
    "cat": "Railroad Crossings",
    "q": "A school bus ahead of you is stopped with red lights flashing. You should:",
    "options": [
      "Stop as long as the red lights are flashing",
      "Slow to 25 mph and pass",
      "Stop, then proceed when you think the children are off"
    ],
    "answer": 0,
    "why": "Remain stopped while a school bus has its red lights flashing, regardless of the children's location."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "Driving at the maximum posted speed in heavy fog is:",
    "options": [
      "Legal and safe",
      "A violation of the Basic Speed Law if unsafe",
      "Required to keep traffic moving"
    ],
    "answer": 1,
    "why": "Even at or below the posted limit, driving too fast for fog conditions violates the Basic Speed Law."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Alcohol reaches the brain:",
    "options": [
      "Only with food",
      "After several hours",
      "Within minutes of drinking"
    ],
    "answer": 2,
    "why": "Alcohol is absorbed quickly and begins affecting the brain within minutes."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "When another driver is trying to merge onto the freeway, you should:",
    "options": [
      "Maintain your position no matter what",
      "Move over or adjust speed to let them in",
      "Speed up to block them"
    ],
    "answer": 1,
    "why": "Cooperate with merging traffic by adjusting speed or moving over when safe."
  },
  {
    "cat": "Passing",
    "q": "You may drive off the paved roadway to pass another vehicle:",
    "options": [
      "Under no circumstances",
      "If the car ahead is turning left",
      "If the shoulder is wide enough"
    ],
    "answer": 0,
    "why": "You may never drive off the paved roadway onto the shoulder to pass."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "Lane splitting (a motorcycle riding between lanes of traffic) in California is:",
    "options": [
      "Legal when done safely",
      "Allowed only on freeways",
      "Illegal"
    ],
    "answer": 0,
    "why": "Lane splitting is legal in California when performed in a safe and prudent manner."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "When a tailgater refuses to pass, you should:",
    "options": [
      "Brake suddenly",
      "Match their speed exactly",
      "Increase your following distance from the car ahead"
    ],
    "answer": 2,
    "why": "Increase your own following distance so you can brake gradually and reduce risk."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "Cutting in front of a truck and slowing down is dangerous because:",
    "options": [
      "The truck cannot stop as quickly as a car",
      "Trucks are fast",
      "Trucks have small mirrors"
    ],
    "answer": 0,
    "why": "A truck needs much more stopping distance; cutting in and braking can cause a rear-end crash."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "You should dim your high beams when:",
    "options": [
      "Only in cities",
      "Within 500 feet of an oncoming vehicle",
      "Never"
    ],
    "answer": 1,
    "why": "Switch to low beams within 500 feet of oncoming vehicles and 300 feet when following another vehicle."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If your headlights fail at night, you should:",
    "options": [
      "Slow down, use flashers, and pull off the road",
      "Continue carefully",
      "Speed up"
    ],
    "answer": 0,
    "why": "Slow down, turn on hazard flashers, and pull off the road safely."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "A broken (dashed) yellow center line means:",
    "options": [
      "You may pass when it is safe",
      "The lane is for turning only",
      "No passing in either direction"
    ],
    "answer": 0,
    "why": "A broken yellow line means you may cross to pass when it is safe to do so."
  },
  {
    "cat": "Parking",
    "q": "Parking too far from the curb is:",
    "options": [
      "Always legal",
      "Fine if within 24 inches",
      "A violation and a hazard"
    ],
    "answer": 2,
    "why": "Parking more than 18 inches from the curb is a violation and can be hazardous."
  },
  {
    "cat": "Parking",
    "q": "When you leave your parked vehicle, you should:",
    "options": [
      "Set the parking brake and lock it",
      "Leave the keys in the ignition",
      "Leave the engine running"
    ],
    "answer": 0,
    "why": "Set the parking brake, turn off the engine, and lock the vehicle when you leave it."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "Unless otherwise posted, the speed limit in a school zone when children are present is:",
    "options": [
      "25 mph",
      "30 mph",
      "15 mph"
    ],
    "answer": 0,
    "why": "The school-zone limit is 25 mph when children are present, though some zones are posted lower (15 mph)."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "The maximum speed when towing a vehicle or trailer on most California highways is:",
    "options": [
      "65 mph",
      "70 mph",
      "55 mph"
    ],
    "answer": 2,
    "why": "Vehicles towing a trailer are limited to 55 mph on California highways."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "A police report after a crash:",
    "options": [
      "Replaces the SR-1",
      "Is never needed",
      "Does not replace the SR-1"
    ],
    "answer": 2,
    "why": "A police report does not satisfy the DMV's separate SR-1 requirement."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "You must carry your driver license:",
    "options": [
      "Only on freeways",
      "Whenever you drive",
      "Only on long trips"
    ],
    "answer": 1,
    "why": "Always carry your driver license while operating a vehicle."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "Motorcycles are harder to see because they are:",
    "options": [
      "Small and easily hidden in blind spots",
      "Brightly colored",
      "Always in the left lane"
    ],
    "answer": 0,
    "why": "Motorcycles are small and can be hidden in blind spots; check carefully before changing lanes."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "A flashing red traffic signal means:",
    "options": [
      "Slow down and proceed",
      "The signal is broken; ignore it",
      "Stop, then proceed when safe"
    ],
    "answer": 2,
    "why": "A flashing red light is treated like a stop sign: stop, then proceed when safe."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "You must report a collision to the police or CHP when:",
    "options": [
      "There is injury, death, or it occurs on a highway",
      "There is no damage",
      "It is minor and no one is hurt"
    ],
    "answer": 0,
    "why": "Report crashes involving injury or death, and follow local rules; on highways notify CHP."
  },
  {
    "cat": "Turns & Signals",
    "q": "You may not make a U-turn:",
    "options": [
      "On any two-lane road",
      "On a divided highway by crossing the median",
      "At a green light"
    ],
    "answer": 1,
    "why": "You may not make a U-turn across a divided highway median or where it is otherwise prohibited."
  },
  {
    "cat": "Parking",
    "q": "When parking uphill or downhill where there is no curb, turn your wheels:",
    "options": [
      "Toward the edge of the road",
      "Toward the center of the road",
      "Straight"
    ],
    "answer": 0,
    "why": "With no curb, turn wheels toward the edge of the road so a rolling car moves away from traffic."
  },
  {
    "cat": "School Buses & Zones",
    "q": "You must remain stopped for a school bus until:",
    "options": [
      "You see the children leave",
      "The red lights stop flashing",
      "The bus moves an inch"
    ],
    "answer": 1,
    "why": "Stay stopped until the flashing red lights are turned off (and the bus moves or signals you on)."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A five-sided (pentagon) sign means:",
    "options": [
      "A school zone or crossing ahead",
      "A hill ahead",
      "A hospital ahead"
    ],
    "answer": 0,
    "why": "The pentagon shape marks a school zone or school crossing."
  },
  {
    "cat": "Parking",
    "q": "A blue painted curb means:",
    "options": [
      "No stopping",
      "Parking for persons with disabilities",
      "Loading zone"
    ],
    "answer": 1,
    "why": "Blue curbs are reserved for parking by persons with disabilities and a valid placard or plate."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "When you see a \"slow-moving vehicle\" emblem (orange triangle), you should:",
    "options": [
      "Tailgate",
      "Pass immediately",
      "Slow down; the vehicle moves much slower"
    ],
    "answer": 2,
    "why": "The orange triangle marks vehicles traveling 25 mph or less, like tractors; slow and pass with care."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "You must file a written report (SR-1) with the DMV within 10 days if a collision causes injury, death, or property damage over:",
    "options": [
      "$1,000",
      "$750",
      "$500"
    ],
    "answer": 0,
    "why": "An SR-1 is required within 10 days if anyone is injured or killed, or property damage exceeds $1,000."
  },
  {
    "cat": "Weather & Visibility",
    "q": "Roads are most slippery:",
    "options": [
      "When the first rain follows a dry spell",
      "During a heavy downpour",
      "After it has rained for a while"
    ],
    "answer": 0,
    "why": "The first rain after a dry spell mixes with oil and dust to make roads especially slippery."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "When the vehicle ahead of you stops for pedestrians, you should:",
    "options": [
      "Pass it on the left",
      "Honk to hurry it along",
      "Stay back and do not pass"
    ],
    "answer": 2,
    "why": "Never pass a vehicle stopped for pedestrians; there may be people you cannot see crossing."
  },
  {
    "cat": "Parking",
    "q": "A curb-side wheel should rest against the curb when parking on a steep hill:",
    "options": [
      "Only downhill",
      "Always, to act as a backup block",
      "Never"
    ],
    "answer": 1,
    "why": "Letting a tire rest against the curb provides a physical block if the brakes fail."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "If you fail a smog check, you generally:",
    "options": [
      "Must sell the car",
      "Lose your license",
      "Cannot renew registration until it passes"
    ],
    "answer": 2,
    "why": "Vehicles that fail required smog checks usually cannot complete registration until repaired and passing."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "A child may use a regular seat belt instead of a booster when they are:",
    "options": [
      "50 pounds",
      "8 years old or at least 4'9\" tall",
      "6 years old"
    ],
    "answer": 1,
    "why": "A child may use the seat belt once they are 8 years old or at least 4 feet 9 inches tall."
  },
  {
    "cat": "Weather & Visibility",
    "q": "In strong crosswinds, you should:",
    "options": [
      "Let go of the wheel",
      "Speed up to push through",
      "Grip the wheel firmly and slow down"
    ],
    "answer": 2,
    "why": "Hold the wheel firmly and reduce speed to keep control in gusty crosswinds."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Open container law applies to:",
    "options": [
      "The driver and passengers in most vehicles",
      "No one in California",
      "Only the driver"
    ],
    "answer": 0,
    "why": "Open containers of alcohol are prohibited for both drivers and passengers in most vehicles."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If your engine stalls while driving, you should:",
    "options": [
      "Stop in the lane",
      "Panic",
      "Steer to the side of the road and restart safely"
    ],
    "answer": 2,
    "why": "Coast to the shoulder, then attempt to restart; keep steering and braking control."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If your wheels drop off the road edge, the worst thing to do is:",
    "options": [
      "Steer gently",
      "Yank the wheel sharply back",
      "Slow down gradually"
    ],
    "answer": 1,
    "why": "Jerking the wheel can cause you to overcorrect and lose control; ease back gently after slowing."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "When an emergency vehicle approaches with siren on, you should:",
    "options": [
      "Speed up to clear the area",
      "Pull to the right edge and stop",
      "Stop in your lane immediately"
    ],
    "answer": 1,
    "why": "Pull over to the right edge of the road and stop until the emergency vehicle passes."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "A solid white line means:",
    "options": [
      "Lane changes are discouraged or prohibited",
      "Lane changes are encouraged",
      "End of the road"
    ],
    "answer": 0,
    "why": "Solid white lines discourage or prohibit crossing; change lanes only when necessary."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If a tire blows out, you should:",
    "options": [
      "Brake hard immediately",
      "Grip the wheel, ease off the gas, and slow gradually",
      "Turn sharply"
    ],
    "answer": 1,
    "why": "Hold the wheel firmly, ease off the accelerator, and slow gently; avoid hard braking or sharp steering."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "An eight-sided (octagon) red sign always means:",
    "options": [
      "Do not enter",
      "Stop",
      "Yield"
    ],
    "answer": 1,
    "why": "The octagon shape is reserved for STOP signs."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "You must turn on your headlights:",
    "options": [
      "Only after dark",
      "30 minutes after sunset to 30 minutes before sunrise, and when visibility is low",
      "Only on freeways"
    ],
    "answer": 1,
    "why": "Use headlights from 30 minutes after sunset to 30 minutes before sunrise and whenever visibility is poor."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "A broken white line between lanes means:",
    "options": [
      "No lane changes allowed",
      "You may change lanes when safe",
      "The lane is for buses"
    ],
    "answer": 1,
    "why": "A broken white line allows lane changes when it is safe to do so."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "Before changing lanes, you should:",
    "options": [
      "Just check your mirrors",
      "Signal, check mirrors, and look over your shoulder",
      "Signal only"
    ],
    "answer": 1,
    "why": "Signal, check mirrors, and glance over your shoulder to check your blind spot before changing lanes."
  },
  {
    "cat": "Parking",
    "q": "The main reason you turn your wheels when parking on a hill is to:",
    "options": [
      "Save the tires",
      "Keep the car from rolling into traffic if the brakes fail",
      "Make parking easier"
    ],
    "answer": 1,
    "why": "Turning the wheels provides a backup so that, if the brakes fail, the car rolls into the curb or off the road rather than into traffic."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "A limit line is the:",
    "options": [
      "Edge of the road",
      "Center divider",
      "Wide white line where you stop at an intersection"
    ],
    "answer": 2,
    "why": "The limit line is the wide white line marking where you must stop at an intersection or crosswalk."
  },
  {
    "cat": "Parking",
    "q": "If you park on a one-way street, you may park:",
    "options": [
      "On either side where permitted",
      "Only on the right",
      "Only on the left"
    ],
    "answer": 0,
    "why": "On a one-way street, you may park on either side where parking is allowed."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "Emergency flashers (hazard lights) should be used:",
    "options": [
      "When stopped or disabled in a hazardous spot",
      "To park illegally",
      "While driving normally"
    ],
    "answer": 0,
    "why": "Use hazard lights when your vehicle is disabled or stopped where it may be a hazard."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "The legal blood alcohol concentration (BAC) limit for drivers 21 and older is:",
    "options": [
      "0.05%",
      "0.10%",
      "0.08%"
    ],
    "answer": 2,
    "why": "For drivers 21 and older, the legal limit is 0.08% BAC."
  },
  {
    "cat": "Freeway Driving",
    "q": "Freeway off-ramps and on-ramps may have:",
    "options": [
      "Higher limits than the freeway",
      "Posted ramp speeds for safe entry/exit",
      "No speed concerns"
    ],
    "answer": 1,
    "why": "Ramps often have advisory or posted speeds; obey them for safe entry and exit."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "If your speed doubles from 20 mph to 40 mph, your stopping distance:",
    "options": [
      "Increases about four times",
      "Doubles",
      "Stays about the same"
    ],
    "answer": 0,
    "why": "Stopping distance increases roughly with the square of speed, so doubling speed roughly quadruples stopping distance."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Alcohol affects your driving by:",
    "options": [
      "Slowing reactions and impairing judgment",
      "Sharpening focus",
      "Improving reaction time"
    ],
    "answer": 0,
    "why": "Alcohol slows reaction time, impairs judgment, and reduces coordination."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "When you flash your brake lights by tapping the brakes, you are:",
    "options": [
      "Signaling a turn",
      "Warning following drivers you will slow",
      "Confusing drivers"
    ],
    "answer": 1,
    "why": "Tapping the brakes flashes your brake lights to alert following drivers before you slow."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "It is legal to drive so slowly that you block normal traffic:",
    "options": [
      "Never, unless safety requires it",
      "When you feel unsafe",
      "During rush hour"
    ],
    "answer": 0,
    "why": "You may not block the normal flow of traffic by driving too slowly except when necessary for safe operation."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "The penalties for DUI increase if:",
    "options": [
      "No one was hurt",
      "It is your first offense",
      "There are repeat offenses or injuries"
    ],
    "answer": 2,
    "why": "Repeat offenses, high BAC, or causing injury all increase DUI penalties."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "When you want to move into a lane occupied by another vehicle you cannot see well, you should:",
    "options": [
      "Wait until you are sure the lane is clear",
      "Proceed slowly",
      "Signal and merge anyway"
    ],
    "answer": 0,
    "why": "Do not change lanes until you have confirmed the lane is clear, including your blind spot."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "A hands-free phone call:",
    "options": [
      "Is illegal for adults",
      "Still causes some cognitive distraction",
      "Eliminates all distraction"
    ],
    "answer": 1,
    "why": "Even hands-free calls cause cognitive distraction; minimize phone use overall."
  },
  {
    "cat": "Passing",
    "q": "It is illegal to pass within ____ of a railroad crossing.",
    "options": [
      "200 feet",
      "100 feet",
      "50 feet"
    ],
    "answer": 1,
    "why": "Passing is prohibited within 100 feet of a railroad crossing."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Combining alcohol with other drugs:",
    "options": [
      "Is safe",
      "Cancels the effects",
      "Can multiply impairment dangerously"
    ],
    "answer": 2,
    "why": "Mixing alcohol with other drugs can multiply impairment and is very dangerous."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "When you see a sign that says \"Wrong Way,\" you should:",
    "options": [
      "Pull over, then turn around safely",
      "Speed up to exit",
      "Continue carefully"
    ],
    "answer": 0,
    "why": "Slow down, pull to the side, and turn around; you are going against traffic."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "A properly worn shoulder belt should cross:",
    "options": [
      "Under the arm",
      "The chest and collarbone area",
      "The neck"
    ],
    "answer": 1,
    "why": "The shoulder belt should lie across the chest and over the collarbone, not the neck or under the arm."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "Keeping a safe following distance helps you:",
    "options": [
      "Drive faster",
      "Avoid signaling",
      "React and brake in time"
    ],
    "answer": 2,
    "why": "Adequate following distance gives you time to perceive hazards and brake safely."
  },
  {
    "cat": "Freeway Driving",
    "q": "When the freeway is congested and stop-and-go, you should:",
    "options": [
      "Switch lanes frequently",
      "Use the shoulder",
      "Stay alert and keep extra following distance"
    ],
    "answer": 2,
    "why": "In stop-and-go traffic, stay alert and keep space ahead so you can stop without rear-ending others."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "If your collision blocks traffic and vehicles are drivable, you should:",
    "options": [
      "Abandon them",
      "Leave them in place",
      "Move them out of the traffic lanes if safe"
    ],
    "answer": 2,
    "why": "If it is safe and the vehicles can move, get them out of traffic lanes after a minor crash."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "If your license is suspended, driving is:",
    "options": [
      "Illegal until reinstated",
      "Allowed for work",
      "Allowed with a passenger"
    ],
    "answer": 0,
    "why": "Driving on a suspended license is illegal until it is reinstated."
  },
  {
    "cat": "Freeway Driving",
    "q": "When entering a freeway, the on-ramp is used to:",
    "options": [
      "Accelerate to merging speed",
      "Stop and wait for a gap",
      "Park temporarily"
    ],
    "answer": 0,
    "why": "Use the on-ramp to reach freeway speed so you can merge safely."
  },
  {
    "cat": "Passing",
    "q": "On a two-lane road, passing is most dangerous because:",
    "options": [
      "The speed limit is high",
      "You may meet oncoming traffic",
      "There is no shoulder"
    ],
    "answer": 1,
    "why": "Passing on a two-lane road puts you in the lane of oncoming traffic, which is the main danger."
  },
  {
    "cat": "School Buses & Zones",
    "q": "You must obey instructions from a school crossing guard:",
    "options": [
      "Only during school hours",
      "Only when children are visible",
      "At all times"
    ],
    "answer": 2,
    "why": "Always obey a school crossing guard's instructions."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "Two sets of solid double yellow lines spaced two or more feet apart should be treated as:",
    "options": [
      "An optional median",
      "A separate traffic lane you cannot cross",
      "A passing zone"
    ],
    "answer": 1,
    "why": "Two sets of double yellow lines two or more feet apart act as a barrier you may not cross."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "Your vehicle registration must be:",
    "options": [
      "Renewed every 5 years",
      "Optional",
      "Kept current and renewed as required"
    ],
    "answer": 2,
    "why": "Keep your registration current; renew it by the due date to drive legally."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "Children under 2 years old must ride in:",
    "options": [
      "A forward-facing seat",
      "A booster seat",
      "A rear-facing car seat unless 40+ lbs or 40+ inches tall"
    ],
    "answer": 2,
    "why": "Children under 2 must be in a rear-facing seat unless they weigh 40+ pounds or are 40+ inches tall."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "If you move out of state, your California registration:",
    "options": [
      "Stays valid forever",
      "Must be handled per the new state's rules",
      "Transfers automatically"
    ],
    "answer": 1,
    "why": "Follow the new state's registration rules after relocating."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "A safe following distance in good conditions is at least:",
    "options": [
      "3 seconds",
      "Half a second",
      "1 second"
    ],
    "answer": 0,
    "why": "Use at least a 3-second following distance, measured as the car ahead passes a fixed point."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "When a traffic signal shows a steady green light, you may:",
    "options": [
      "Proceed if the intersection is clear",
      "Go regardless of cross traffic",
      "Stop and wait"
    ],
    "answer": 0,
    "why": "A green light means go, but only if the intersection is clear and you can proceed safely."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "Wearing headphones covering both ears while driving is:",
    "options": [
      "Illegal in California",
      "Legal",
      "Recommended"
    ],
    "answer": 0,
    "why": "It is illegal to wear headphones or earplugs in both ears while driving."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "When approaching a curve, you should slow down:",
    "options": [
      "Before you enter the curve",
      "After you enter the curve",
      "Only if other cars are present"
    ],
    "answer": 0,
    "why": "Reduce speed before entering a curve; braking hard mid-curve can cause a skid."
  },
  {
    "cat": "School Buses & Zones",
    "q": "If you are unsure whether a school bus's lights are red or yellow, you should:",
    "options": [
      "Pass quickly",
      "Be prepared to stop",
      "Proceed"
    ],
    "answer": 1,
    "why": "When in doubt, slow down and be ready to stop for the school bus."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "Unless otherwise posted, the speed limit in a residential or business district is:",
    "options": [
      "35 mph",
      "20 mph",
      "25 mph"
    ],
    "answer": 2,
    "why": "The default limit in residential and business districts is 25 mph unless signs say otherwise."
  },
  {
    "cat": "Railroad Crossings",
    "q": "If your vehicle stalls on the tracks and a train is coming, you should:",
    "options": [
      "Stay and try to restart it",
      "Get everyone out and move away from the tracks",
      "Push the car yourself"
    ],
    "answer": 1,
    "why": "Get everyone out immediately and move away from the tracks at an angle toward the train, then call for help."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "If you cannot give a bicyclist 3 feet when passing, you should:",
    "options": [
      "Pass anyway",
      "Slow down and pass only when safe",
      "Honk and pass"
    ],
    "answer": 1,
    "why": "If 3 feet is not possible, slow to a safe speed and pass only when it can be done safely."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "If you are stopped for suspected DUI, field sobriety and chemical tests:",
    "options": [
      "Cannot be requested",
      "May be required, with penalties for refusal",
      "Are optional with no consequence"
    ],
    "answer": 1,
    "why": "Chemical testing after a lawful DUI arrest is required under implied consent, with penalties for refusal."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "You may turn left on a red light:",
    "options": [
      "From a one-way street onto another one-way street, after stopping, where permitted",
      "Never",
      "Anytime"
    ],
    "answer": 0,
    "why": "A left turn on red is allowed from a one-way street onto a one-way street after stopping, unless prohibited."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "A good scanning habit is to:",
    "options": [
      "Stare at the car ahead",
      "Look only at the road surface",
      "Keep your eyes moving and check mirrors regularly"
    ],
    "answer": 2,
    "why": "Keep your eyes moving, check mirrors every several seconds, and watch the sides."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "At a roundabout, you must yield to:",
    "options": [
      "Vehicles entering after you",
      "Vehicles already in the circle",
      "Pedestrians only"
    ],
    "answer": 1,
    "why": "Entering traffic must yield to vehicles already circulating in the roundabout."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "Yellow signs generally:",
    "options": [
      "Show services",
      "Warn of general conditions ahead",
      "Give directions"
    ],
    "answer": 1,
    "why": "Yellow signs are general warning signs alerting you to conditions ahead."
  },
  {
    "cat": "Freeway Driving",
    "q": "Entering or exiting a carpool lane should be done:",
    "options": [
      "Anywhere along the lane",
      "At any time",
      "Only where dashed lines or openings allow"
    ],
    "answer": 2,
    "why": "Enter or exit HOV lanes only where the line is broken or an opening is provided."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "An SR-1 report must be filed:",
    "options": [
      "Only if police came",
      "Only if you were at fault",
      "Regardless of who was at fault"
    ],
    "answer": 2,
    "why": "The SR-1 must be filed regardless of fault when thresholds are met."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "The area you cannot see in your mirrors is called the:",
    "options": [
      "Blind spot",
      "Dead zone",
      "Buffer zone"
    ],
    "answer": 0,
    "why": "The blind spot is the area beside and slightly behind your vehicle not visible in your mirrors."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "Proof of insurance must be:",
    "options": [
      "Carried and shown after a collision or when requested",
      "Optional",
      "Kept at home"
    ],
    "answer": 0,
    "why": "Carry evidence of financial responsibility (insurance) and show it when required."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "If an oncoming car fails to dim its high beams, you should:",
    "options": [
      "Flash your high beams back",
      "Close your eyes",
      "Look toward the right edge of your lane"
    ],
    "answer": 2,
    "why": "Avoid the glare by looking toward the right edge of your lane until the vehicle passes."
  },
  {
    "cat": "Passing",
    "q": "After passing, return to your lane when:",
    "options": [
      "You feel like it",
      "Your rear bumper clears them",
      "You can see both headlights of the passed car in your mirror"
    ],
    "answer": 2,
    "why": "Return only when the passed vehicle's headlights are visible in your rearview mirror, ensuring a safe gap."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "In a sudden emergency, the best general approach is to:",
    "options": [
      "Stay calm and make smooth, controlled inputs",
      "React with sharp inputs",
      "Close your eyes"
    ],
    "answer": 0,
    "why": "Stay calm and use smooth steering and braking; sudden inputs can worsen a loss of control."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "When a motorcycle is in the lane next to you, before changing lanes you should:",
    "options": [
      "Check your blind spot for it",
      "Assume it moved",
      "Signal only"
    ],
    "answer": 0,
    "why": "Always check your blind spot for motorcycles before changing lanes; they are easy to miss."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "You should turn on headlights in a tunnel because:",
    "options": [
      "Tunnels are well lit",
      "It is required and improves visibility",
      "It is optional"
    ],
    "answer": 1,
    "why": "Headlights in tunnels improve visibility and are required for safe travel."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "California's \"Move Over\" law requires you to:",
    "options": [
      "Stop in the lane",
      "Speed up past emergency vehicles",
      "Slow down and move over for stopped emergency/utility vehicles"
    ],
    "answer": 2,
    "why": "Slow down and, when safe, move over a lane for stopped emergency, tow, or utility vehicles with flashing lights."
  },
  {
    "cat": "Railroad Crossings",
    "q": "You may cross railroad tracks when:",
    "options": [
      "The signals are off and it is clear",
      "A train is in sight but far",
      "The gates are partly down"
    ],
    "answer": 0,
    "why": "Cross only when signals are off, gates are fully up, and the tracks are clear in both directions."
  },
  {
    "cat": "Turns & Signals",
    "q": "Making a right turn, you should be especially alert for:",
    "options": [
      "Bicyclists and pedestrians on your right",
      "Oncoming left-turners",
      "Traffic behind you only"
    ],
    "answer": 0,
    "why": "Right turns require checking for bicyclists and pedestrians who may be on your right."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "The safest choice if you plan to drink is to:",
    "options": [
      "Drive slowly",
      "Use a designated driver, rideshare, or taxi",
      "Wait 10 minutes"
    ],
    "answer": 1,
    "why": "Plan a sober ride; never drive after drinking."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If your accelerator sticks, you should:",
    "options": [
      "Shift to neutral and brake to a stop",
      "Turn off the key at speed",
      "Keep driving"
    ],
    "answer": 0,
    "why": "Shift to neutral, brake to slow, then steer off the road; do not turn the key fully off while moving."
  },
  {
    "cat": "Pedestrians",
    "q": "When a traffic signal turns green but pedestrians are still in the crosswalk, you should:",
    "options": [
      "Honk",
      "Wait for them to finish crossing",
      "Proceed around them"
    ],
    "answer": 1,
    "why": "Let pedestrians finish crossing before you proceed, even with a green light."
  },
  {
    "cat": "Freeway Driving",
    "q": "The safest following distance on the freeway is at least:",
    "options": [
      "1 second",
      "2 seconds",
      "3 or more seconds"
    ],
    "answer": 2,
    "why": "Use a 3-second-or-more following distance at freeway speeds, increasing it in poor conditions."
  },
  {
    "cat": "Passing",
    "q": "You want to pass a long line of cars on a two-lane road. You should:",
    "options": [
      "Pass them all at once if you can",
      "Use the shoulder",
      "Generally avoid it; it is risky"
    ],
    "answer": 2,
    "why": "Passing multiple vehicles at once greatly increases risk; avoid it."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "To avoid last-minute moves, you should look ahead about:",
    "options": [
      "10 to 15 seconds",
      "Just past the hood",
      "1 to 2 seconds"
    ],
    "answer": 0,
    "why": "Scan 10 to 15 seconds ahead to spot problems early and react smoothly."
  },
  {
    "cat": "Following Distance & Tailgating",
    "q": "If the vehicle ahead stops suddenly and you are too close, you may:",
    "options": [
      "Pass it",
      "Rear-end it",
      "Stop easily"
    ],
    "answer": 1,
    "why": "Following too closely risks a rear-end collision if the vehicle ahead brakes hard."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "Raised yellow pavement markers next to a lane indicate:",
    "options": [
      "A bike lane",
      "A passing zone",
      "The center of the road or a barrier"
    ],
    "answer": 2,
    "why": "Raised yellow markers reinforce center lines or barriers between opposing traffic."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "If you miss your freeway exit, you should:",
    "options": [
      "Stop and wait for a gap",
      "Back up on the shoulder",
      "Continue to the next exit"
    ],
    "answer": 2,
    "why": "Never stop or back up on a freeway; go to the next exit instead."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "Wind gusts and air turbulence near big trucks can:",
    "options": [
      "Push your vehicle; keep both hands on the wheel",
      "Be ignored",
      "Help your steering"
    ],
    "answer": 0,
    "why": "Passing or being passed by a big rig creates air turbulence; hold the wheel firmly."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "You may drive in a bike lane:",
    "options": [
      "Anytime traffic is heavy",
      "To pass on the right",
      "When parking, entering/leaving the road, or turning, within 200 feet of the turn"
    ],
    "answer": 2,
    "why": "You may enter a bike lane only to park, enter or leave the roadway, or to turn, and only within 200 feet of the turn."
  },
  {
    "cat": "Weather & Visibility",
    "q": "When visibility is poor, you should:",
    "options": [
      "Speed up to get through",
      "Slow down and turn on low-beam headlights",
      "Use high beams"
    ],
    "answer": 1,
    "why": "Slow down and use low beams to improve your ability to see and be seen."
  },
  {
    "cat": "Pedestrians",
    "q": "A pedestrian crossing against a \"Don't Walk\" signal:",
    "options": [
      "Still must be given care to avoid",
      "Should be hit if necessary",
      "Has full right-of-way"
    ],
    "answer": 0,
    "why": "Even when a pedestrian crosses improperly, you must take care to avoid a collision."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "If you witness a collision, you may be asked to:",
    "options": [
      "Leave immediately",
      "Repair the cars",
      "Provide a statement as a witness"
    ],
    "answer": 2,
    "why": "Witnesses may give statements to help establish what happened."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "Distracted driving includes:",
    "options": [
      "Only phone calls",
      "Only texting",
      "Eating, grooming, and adjusting devices"
    ],
    "answer": 2,
    "why": "Distraction includes anything that takes your eyes, hands, or mind off driving—eating, grooming, devices, and more."
  },
  {
    "cat": "Pedestrians",
    "q": "Near schools, parks, and residential areas, you should watch especially for:",
    "options": [
      "Children and pedestrians",
      "Wildlife",
      "Trains"
    ],
    "answer": 0,
    "why": "Be especially alert for children and pedestrians in these areas."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A flashing red signal at a railroad crossing means:",
    "options": [
      "Slow down only",
      "Proceed if no train is visible",
      "Stop; a train is approaching"
    ],
    "answer": 2,
    "why": "Flashing red lights at a crossing mean a train is approaching; stop and wait."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "A provisional license holder under 18 has restrictions on:",
    "options": [
      "Highway driving only",
      "Daytime driving",
      "Nighttime driving and passengers for the first 12 months"
    ],
    "answer": 2,
    "why": "Provisional drivers face nighttime and passenger restrictions during the first 12 months."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Marijuana use before driving:",
    "options": [
      "Improves focus",
      "Is always legal while driving",
      "Impairs driving and can lead to a DUI"
    ],
    "answer": 2,
    "why": "Driving under the influence of marijuana is illegal and impairs your ability to drive safely."
  },
  {
    "cat": "Weather & Visibility",
    "q": "When driving at night, you should:",
    "options": [
      "Slow down because you can see less far",
      "Speed up to finish sooner",
      "Use high beams in traffic"
    ],
    "answer": 0,
    "why": "At night you can see less, so reduce speed to keep within your stopping sight distance."
  },
  {
    "cat": "Pedestrians",
    "q": "When children are playing near the street, you should:",
    "options": [
      "Slow down and be prepared to stop",
      "Maintain speed",
      "Sound your horn continuously"
    ],
    "answer": 0,
    "why": "Slow down and be ready to stop; children may run into the street suddenly."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "Eating or drinking while driving:",
    "options": [
      "Is always fine",
      "Can be a dangerous distraction",
      "Improves alertness"
    ],
    "answer": 1,
    "why": "Eating and drinking take attention and a hand off the wheel and can be hazardous."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "If you can't see a truck driver's mirrors:",
    "options": [
      "They can see you",
      "They probably can't see you either",
      "It doesn't matter"
    ],
    "answer": 1,
    "why": "If you can't see the driver in their mirrors, they likely can't see you."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "The best way to avoid a DUI is to:",
    "options": [
      "Drink only beer",
      "Not drive after consuming alcohol or drugs",
      "Drive on back roads"
    ],
    "answer": 1,
    "why": "Simply do not drive after drinking or using impairing drugs."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Driving under the influence of prescription medication that impairs you is:",
    "options": [
      "Always legal",
      "Illegal if it affects your driving",
      "Fine with a prescription"
    ],
    "answer": 1,
    "why": "You can be charged with DUI if any drug, including prescription medication, impairs your driving."
  },
  {
    "cat": "Freeway Driving",
    "q": "To exit a freeway, you should:",
    "options": [
      "Slow down in the through lane first",
      "Stop and back up if you miss it",
      "Move into the exit lane, then slow on the off-ramp"
    ],
    "answer": 2,
    "why": "Move into the exit/deceleration lane and reduce speed on the ramp, not in the through lanes."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A pennant-shaped sign on the left side of the road means:",
    "options": [
      "No U-turn",
      "No passing zone",
      "Merge ahead"
    ],
    "answer": 1,
    "why": "The pennant shape marks the beginning of a no-passing zone."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "Airbags are designed to work:",
    "options": [
      "Only for the driver",
      "Together with seat belts",
      "Instead of seat belts"
    ],
    "answer": 1,
    "why": "Airbags supplement, not replace, seat belts; always use both."
  },
  {
    "cat": "Parking",
    "q": "It is illegal to park within ____ of a fire hydrant.",
    "options": [
      "15 feet",
      "10 feet",
      "25 feet"
    ],
    "answer": 0,
    "why": "Do not park within 15 feet of a fire hydrant."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "In California, seat belts must be worn by:",
    "options": [
      "Front-seat occupants only",
      "The driver and all passengers",
      "The driver only"
    ],
    "answer": 1,
    "why": "The driver and all passengers must wear seat belts in California."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "When a truck makes a wide right turn, you should:",
    "options": [
      "Honk",
      "Wait; do not move into the gap on its right",
      "Pass on its right"
    ],
    "answer": 1,
    "why": "Never pull into the space on the right of a truck making a wide right turn."
  },
  {
    "cat": "Freeway Driving",
    "q": "Carpool (HOV) lanes require:",
    "options": [
      "A special license",
      "Payment of a toll always",
      "A minimum number of occupants"
    ],
    "answer": 2,
    "why": "HOV lanes require a minimum number of occupants (or qualifying clean-air decal) during posted hours."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "Drivers under 18 may use a cell phone while driving:",
    "options": [
      "For texting only",
      "For hands-free calls",
      "Not at all, except in an emergency"
    ],
    "answer": 2,
    "why": "Drivers under 18 may not use any cell phone, handheld or hands-free, except in a genuine emergency."
  },
  {
    "cat": "School Buses & Zones",
    "q": "When approaching a school bus stopped ahead in your lane with red lights flashing, you should:",
    "options": [
      "Slow and continue",
      "Stop and remain stopped",
      "Change lanes and pass"
    ],
    "answer": 1,
    "why": "Stop and stay stopped; do not attempt to pass while red lights flash."
  },
  {
    "cat": "Headlights & Vehicle Lights",
    "q": "High beams should be used:",
    "options": [
      "On dark open roads with no nearby traffic",
      "In fog",
      "In heavy traffic"
    ],
    "answer": 0,
    "why": "Use high beams on open, dark roads when no oncoming or leading vehicles are nearby."
  },
  {
    "cat": "Weather & Visibility",
    "q": "If a heavy rainstorm makes it impossible to see, you should:",
    "options": [
      "Pull completely off the road and turn on emergency flashers",
      "Stop in the lane",
      "Keep driving slowly in the lane"
    ],
    "answer": 0,
    "why": "If you truly cannot see, pull well off the road and use flashers until conditions improve."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "Vehicle registration renewal notices are sent by the DMV but it is your responsibility to:",
    "options": [
      "Renew only if reminded",
      "Wait for a call",
      "Renew on time even if you don't get a notice"
    ],
    "answer": 2,
    "why": "You must renew on time even if you never receive a renewal notice."
  },
  {
    "cat": "Bicycles & Motorcycles",
    "q": "When sharing the road with cyclists at night, watch for:",
    "options": [
      "Reflectors and lights",
      "Only headlights",
      "Nothing different"
    ],
    "answer": 0,
    "why": "Look for bicycle lights and reflectors at night; cyclists can be hard to see."
  },
  {
    "cat": "Passing",
    "q": "When being passed by another vehicle, you should:",
    "options": [
      "Maintain or slightly reduce your speed",
      "Move into their lane",
      "Speed up"
    ],
    "answer": 0,
    "why": "Hold a steady speed or ease off slightly so the passing driver can complete the pass safely."
  },
  {
    "cat": "Freeway Driving",
    "q": "If your vehicle breaks down on the freeway, you should:",
    "options": [
      "Pull onto the right shoulder as far as possible",
      "Leave it in the fast lane",
      "Stop in a travel lane"
    ],
    "answer": 0,
    "why": "Get the vehicle as far onto the right shoulder as possible, away from traffic."
  },
  {
    "cat": "Turns & Signals",
    "q": "Before turning, you should signal:",
    "options": [
      "Only if other cars are near",
      "Just as you begin the turn",
      "Continuously for the last 100 feet"
    ],
    "answer": 2,
    "why": "Signal continuously for the last 100 feet, regardless of whether traffic is visible."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "Looking far ahead while driving helps you:",
    "options": [
      "Steer straighter and anticipate",
      "Use less fuel",
      "Avoid mirrors"
    ],
    "answer": 0,
    "why": "Looking well ahead helps you steer smoothly and spot hazards in time."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "A lane with a white diamond symbol painted on it is:",
    "options": [
      "A bus-only lane",
      "A turn lane",
      "A carpool/HOV lane"
    ],
    "answer": 2,
    "why": "A white diamond marks a carpool (HOV) lane with occupancy requirements."
  },
  {
    "cat": "Pedestrians",
    "q": "When turning at a corner, you should yield to:",
    "options": [
      "Pedestrians crossing your path",
      "No one",
      "Following traffic"
    ],
    "answer": 0,
    "why": "Yield to pedestrians crossing the street you are entering."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "When merging near trucks, remember they:",
    "options": [
      "Can stop instantly",
      "Accelerate quickly",
      "Need more time and space to react"
    ],
    "answer": 2,
    "why": "Give trucks room when merging; they need more time and distance to adjust."
  },
  {
    "cat": "Pedestrians",
    "q": "If you approach a pedestrian in a crosswalk while turning, you should:",
    "options": [
      "Complete your turn first",
      "Speed up to clear the crosswalk",
      "Stop and let them cross"
    ],
    "answer": 2,
    "why": "Stop and yield to the pedestrian before completing your turn."
  },
  {
    "cat": "Turns & Signals",
    "q": "To turn left from a one-way street onto a one-way street, start from:",
    "options": [
      "The far left lane",
      "The center lane",
      "The far right lane"
    ],
    "answer": 0,
    "why": "On a one-way street, make a left turn from the far left lane."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "You drive defensively when you:",
    "options": [
      "Keep your eyes moving and look for hazards",
      "Follow closely",
      "Watch only the car ahead"
    ],
    "answer": 0,
    "why": "Defensive driving means scanning constantly and anticipating possible hazards."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "Large trucks have blind spots that are:",
    "options": [
      "Smaller than cars'",
      "Nonexistent",
      "Larger than most passenger vehicles'"
    ],
    "answer": 2,
    "why": "Trucks have large blind spots (\"No-Zones\") on all sides where they cannot see you."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If your hood flies up while driving, you should:",
    "options": [
      "Slow down, look through the gap or side, and pull over",
      "Stick your head out",
      "Stop instantly"
    ],
    "answer": 0,
    "why": "Slow down, try to see under or around the hood, and pull off the road carefully."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "Pedestrians in a crosswalk:",
    "options": [
      "Must yield to vehicles",
      "Have the right-of-way only at signals",
      "Have the right-of-way"
    ],
    "answer": 2,
    "why": "Pedestrians lawfully in a crosswalk, marked or unmarked, have the right-of-way."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "When an emergency vehicle approaches from any direction with siren and lights, you must:",
    "options": [
      "Pull to the right and stop until it passes",
      "Continue normally",
      "Speed up"
    ],
    "answer": 0,
    "why": "Yield by pulling to the right edge and stopping until the emergency vehicle passes."
  },
  {
    "cat": "Defensive Driving, Blind Spots & Mirrors",
    "q": "When another driver is aggressive or angry, you should:",
    "options": [
      "Brake-check them",
      "Stay calm, avoid eye contact, and give them room",
      "Engage them"
    ],
    "answer": 1,
    "why": "Do not engage aggressive drivers; stay calm and let them go ahead."
  },
  {
    "cat": "Turns & Signals",
    "q": "Hand signal for stopping or slowing is:",
    "options": [
      "Arm bent upward",
      "Arm bent downward, pointing to the ground",
      "Arm straight out"
    ],
    "answer": 1,
    "why": "Slow/stop: arm out and bent downward, hand pointing to the ground."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "The speed limit in an alley is:",
    "options": [
      "15 mph",
      "20 mph",
      "10 mph"
    ],
    "answer": 0,
    "why": "The maximum speed in any alley is 15 mph."
  },
  {
    "cat": "Alcohol, Drugs & DUI",
    "q": "Even one drink can:",
    "options": [
      "Have no effect",
      "Improve your driving",
      "Begin to impair your driving ability"
    ],
    "answer": 2,
    "why": "Impairment can begin with the first drink, before you feel \"drunk.\""
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "When approaching a stopped public transit bus signaling to merge:",
    "options": [
      "Pass quickly",
      "Yield and let it re-enter traffic when safe",
      "Block it"
    ],
    "answer": 1,
    "why": "Yield to a transit bus signaling to re-enter the flow of traffic when you can do so safely."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "On the freeway, you should follow a large truck:",
    "options": [
      "In its blind spot",
      "Closely so the driver sees you",
      "Farther back than a passenger vehicle"
    ],
    "answer": 2,
    "why": "Leave more following distance behind trucks; you can see less and they stop slower."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "Green guide signs are used to:",
    "options": [
      "Give directions, distances, and destinations",
      "Mark construction",
      "Warn of hazards"
    ],
    "answer": 0,
    "why": "Green signs provide directional and destination information."
  },
  {
    "cat": "Pedestrians",
    "q": "Pedestrians in a crosswalk, marked or unmarked, have:",
    "options": [
      "No special rights",
      "The right-of-way",
      "The right-of-way only at signals"
    ],
    "answer": 1,
    "why": "Pedestrians lawfully crossing in any crosswalk have the right-of-way."
  },
  {
    "cat": "Speed Limits & Basic Speed Law",
    "q": "When entering traffic from a stopped position, you should:",
    "options": [
      "Build up speed gradually to merge safely",
      "Wait until the road is completely empty",
      "Accelerate quickly to the speed limit"
    ],
    "answer": 0,
    "why": "Build speed gradually so you can merge smoothly with the existing flow of traffic."
  },
  {
    "cat": "Parking",
    "q": "When parking parallel to the curb on a level street, your wheels must be within ____ of the curb.",
    "options": [
      "18 inches",
      "24 inches",
      "12 inches"
    ],
    "answer": 0,
    "why": "Park within 18 inches of the curb when parallel parking."
  },
  {
    "cat": "Licensing, Registration & DMV",
    "q": "When you buy a vehicle, you must register it within:",
    "options": [
      "30 days",
      "10 days",
      "60 days"
    ],
    "answer": 1,
    "why": "Register a newly purchased vehicle with the DMV within 10 days."
  },
  {
    "cat": "Lane Use & Changing Lanes",
    "q": "On a road with three lanes in your direction, the center lane is generally best for:",
    "options": [
      "Steady through travel",
      "Slow traffic",
      "Frequent passing"
    ],
    "answer": 0,
    "why": "The center lane is good for steady through travel, leaving the right for slower traffic and the left for passing."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "If a truck is passing you, you should:",
    "options": [
      "Keep a steady speed and stay in your lane",
      "Move toward it",
      "Speed up"
    ],
    "answer": 0,
    "why": "Hold a steady speed so the truck can complete its pass safely."
  },
  {
    "cat": "Weather & Visibility",
    "q": "Hydroplaning happens when:",
    "options": [
      "Brakes overheat",
      "Tires ride on a film of water and lose grip",
      "The engine stalls"
    ],
    "answer": 1,
    "why": "Hydroplaning occurs when tires ride up on water and lose contact with the road."
  },
  {
    "cat": "Right-of-Way & Intersections",
    "q": "You are in the intersection waiting to turn left when the light turns yellow. You should:",
    "options": [
      "Stop and wait in the intersection",
      "Reverse out of the intersection",
      "Complete the turn when safe"
    ],
    "answer": 2,
    "why": "Complete your left turn when it is safe; you should not be stranded in the intersection."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "Blue road signs indicate:",
    "options": [
      "Motorist services like food, gas, and lodging",
      "Construction",
      "Sharp curves"
    ],
    "answer": 0,
    "why": "Blue signs point to motorist services such as gas, food, lodging, and hospitals."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "Road rage and aggressive driving:",
    "options": [
      "Increase the risk of crashes and violence",
      "Are legal",
      "Are effective"
    ],
    "answer": 0,
    "why": "Aggressive driving raises crash risk; stay calm and avoid confrontations."
  },
  {
    "cat": "Collisions & Reporting",
    "q": "Moving an injured person after a crash:",
    "options": [
      "Should be avoided unless there is danger like fire",
      "Is required by law",
      "Should always be done immediately"
    ],
    "answer": 0,
    "why": "Do not move an injured person unless they face imminent danger such as fire; wait for trained help."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "Children under 8 years old (and under 4'9\") must be secured in:",
    "options": [
      "A car seat or booster in the back seat",
      "The front seat",
      "A regular seat belt"
    ],
    "answer": 0,
    "why": "Children under 8 and under 4'9\" must use a car seat or booster in the back seat."
  },
  {
    "cat": "Passing",
    "q": "When you intend to pass another vehicle, you should:",
    "options": [
      "Assume the other driver will let you in",
      "Expect a constant speed from them",
      "Not assume the driver will make space for you"
    ],
    "answer": 2,
    "why": "Never assume another driver will make room; be ready in case they speed up or change lanes."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "An unsecured load that falls onto the road:",
    "options": [
      "Is legal",
      "Is not your responsibility",
      "Can cause crashes and lead to penalties"
    ],
    "answer": 2,
    "why": "You are responsible for securing your load; debris can cause crashes and bring fines."
  },
  {
    "cat": "Traffic Signals & Signs",
    "q": "If a traffic signal and a posted sign conflict, you should:",
    "options": [
      "Obey the sign",
      "Obey a police officer over both",
      "Use your own judgment"
    ],
    "answer": 1,
    "why": "Directions from a law enforcement officer override signals and signs."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "Failing to buckle up can result in:",
    "options": [
      "No penalty",
      "Loss of license",
      "A traffic ticket and fine"
    ],
    "answer": 2,
    "why": "Not wearing a seat belt is a citable offense with a fine."
  },
  {
    "cat": "Passing",
    "q": "You should not pass when:",
    "options": [
      "The road is straight",
      "On a curve or hill where you cannot see ahead",
      "Traffic is light"
    ],
    "answer": 1,
    "why": "Do not pass where your view is limited, such as on curves, hills, or near intersections."
  },
  {
    "cat": "Seat Belts & Child Safety",
    "q": "The driver is responsible for ensuring that passengers under ____ are properly restrained.",
    "options": [
      "8",
      "18",
      "16"
    ],
    "answer": 2,
    "why": "Drivers are responsible for properly restraining passengers under 16."
  },
  {
    "cat": "Lane Markings & Lines",
    "q": "Diagonal yellow or white stripes across a lane or shoulder mark:",
    "options": [
      "An area you should not drive on",
      "A parking zone",
      "A passing area"
    ],
    "answer": 0,
    "why": "Diagonally striped (chevron) areas mark zones you should not drive over, such as gore points."
  },
  {
    "cat": "Sharing the Road with Trucks",
    "q": "Driving directly behind a truck:",
    "options": [
      "Is the safest position",
      "Gives you a clear view ahead",
      "Blocks your view of the road ahead"
    ],
    "answer": 2,
    "why": "Following directly behind a truck blocks your view; drop back so you can see around it."
  },
  {
    "cat": "Emergencies & Vehicle Problems",
    "q": "If brakes get wet and weak after a puddle, you should:",
    "options": [
      "Stop driving",
      "Dry them by braking gently while moving slowly",
      "Pump hard once"
    ],
    "answer": 1,
    "why": "Lightly apply the brakes while driving slowly to dry them and restore stopping power."
  },
  {
    "cat": "Miscellaneous Rules & Penalties",
    "q": "Using your high beams to retaliate against a glaring driver is:",
    "options": [
      "Smart",
      "Dangerous; look away from the glare instead",
      "Required"
    ],
    "answer": 1,
    "why": "Do not retaliate with high beams; look toward the right edge of your lane to avoid glare."
  },
  {
    "cat": "Distracted Driving & Cell Phones",
    "q": "Looking away from the road for even a few seconds:",
    "options": [
      "Is harmless",
      "Improves focus",
      "Can cause you to miss critical hazards"
    ],
    "answer": 2,
    "why": "A few seconds of distraction at speed covers a lot of distance and can be deadly."
  },
  {
    "cat": "Turns & Signals",
    "q": "Before backing up, you should:",
    "options": [
      "Rely on mirrors only",
      "Look over your right shoulder through the rear window",
      "Honk and reverse"
    ],
    "answer": 1,
    "why": "Turn and look over your right shoulder through the rear window; do not rely solely on mirrors or cameras."
  },
  {
    "cat": "Turns & Signals",
    "q": "To make a right turn, you should:",
    "options": [
      "Stay close to the right edge of the road",
      "Swing wide to the left first",
      "Turn from the center lane"
    ],
    "answer": 0,
    "why": "Approach a right turn from as far right as practical and turn into the nearest right lane."
  }
];

export default questions;
