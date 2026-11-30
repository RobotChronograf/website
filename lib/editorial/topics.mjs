// Presentation-only editorial map. CMS remains the authority for publication.
export const topics = [
  {
    slug:'time', title:'Time in robotics', description:'Clock domains, synchronization and uncertainty in autonomous systems.',
    heading:'Time in robotics: clocks, synchronization and uncertainty',
    intro:'A robot receives observations, schedules work and records events across different clocks. This editorial track asks how to describe those time domains and their limits without treating a timestamp as proof of synchronization.',
    questions:['How should elapsed time and wall-clock timestamps be distinguished?','How can observations from different clock domains be compared?','What uncertainty and clock-source information should accompany a temporal claim?'],
    references:[{label:'Chronograf specification — time representation proposals',href:'https://github.com/RobotChronograf/chronograf-spec'},{label:'OpenRGD — Robot Chronograf research',href:'https://openrgd.org/research/robot-chronograf'}],
    approved:false
  },
  {
    slug:'history', title:'Robot history and provenance', description:'Event records, temporal provenance and causal ordering in robotics.',
    heading:'Robot history: events, provenance and causal ordering',
    intro:'This track separates recorded observations from reconstructed timelines and claims about what caused an event. It asks which source, ordering and verification evidence a robot history should retain.',
    questions:['What should an event record preserve for later replay?','How should event time, observation time and record time be distinguished?','When does an ordering claim require more evidence than a timestamp?'],
    references:[{label:'OpenRGD — History versus memory research thesis',href:'https://openrgd.org/research/theses/history-versus-memory'},{label:'OpenRGD — Time and memory architecture',href:'https://openrgd.org/architecture/time-memory'}],
    approved:false
  },
  {
    slug:'intelligence', title:'Temporal intelligence', description:'Temporal reasoning, cognitive memory and continuity in embodied agents.',
    heading:'Temporal intelligence: reasoning, memory and continuity',
    intro:'This research track examines how an embodied agent may reason about events, delays, predictions and its own history. These are questions and proposed models, not demonstrations of autonomous cognition or a certified timing runtime.',
    questions:['How should an agent reason over delayed or stale observations?','How can revisable memory remain distinct from recorded history?','What evidence is needed to study continuity across runtime restarts?'],
    references:[{label:'OpenRGD — Time and memory architecture',href:'https://openrgd.org/architecture/time-memory'},{label:'OpenRGD — Life continuity beyond runtime research thesis',href:'https://openrgd.org/research/theses/life-continuity-beyond-runtime'}],
    approved:false
  }
]
export const topicPath=slug=>'/topics/'+slug
export const getTopic=slug=>topics.find(topic=>topic.slug===slug)??null
export const hasApprovedTopics=()=>topics.some(topic=>topic.approved===true)
