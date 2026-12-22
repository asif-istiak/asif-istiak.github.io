const papers = [
[2026,"Morpho-mechanical responses of femoral and tibial cartilage to graded enzymatic degradation","A. Istiak, L. S. Notto, S. Islam, T. R. Faisal","Journal of the Mechanical Behavior of Biomedical Materials","10.1016/j.jmbbm.2026.107725","Biomechanics"],
[2026,"Influence of enzymatic degeneration and mechanical damage on cartilage tissue mechanics: an in vitro biomechanical study","A. Istiak, A. S. Bahar Moni, T. R. Faisal","The Knee","10.1016/j.knee.2026.104604","Biomechanics"],
[2026,"From tissue to chondrocyte deformation: an in silico modeling for mechanistic understanding of zone-specific cartilage micro-mechanics","S. Islam, M. Adouni, A. Istiak, T. R. Faisal","Journal of Biomechanics Open","10.1016/j.jbmo.2026.100020","Biomechanics"],
[2025,"Therapeutic potential of COMP and TIMP-3 in preserving cartilage integrity compromised by proteases: A histo-mechanical study","A. Istiak, A. Lawrence, J. Boesel, M. I. Kayes, A. S. Bahar Moni, T. R. Faisal","Journal of the Mechanical Behavior of Biomedical Materials","10.1016/j.jmbbm.2025.107183","Biomechanics"],
[2025,"Conversion of an FDM printer to direct ink write 3D bioprinter utilizing an efficient and cost-effective extrusion system","Y. H. Dang, E. Dauzat, A. Istiak, K. Jackson, V. Songe, L. West, M. I. Kayes, M. S. Islam, T. R. Faisal","Annals of 3D Printed Medicine","10.1016/j.stlm.2025.100212","Engineering"],
[2025,"Hyperelastic constitutive modeling of healthy and enzymatically mediated degraded articular cartilage","A. Istiak, S. Islam, M. Adouni, T. R. Faisal","Biomechanics and Modeling in Mechanobiology","10.1007/s10237-024-01919-2","Biomechanics"],
[2024,"Development of shape-memory polymer fiber reinforced epoxy composites for debondable adhesives","A. Istiak, H. Y. Hwang","Materials Today Communications","10.1016/j.mtcomm.2023.108015","Engineering"],
[2023,"Characterization and selection of tailorable heat-triggered epoxy shape memory polymers for epoxy debondable adhesives","A. Istiak, H. G. Lee, H. Y. Hwang","Macromolecular Chemistry and Physics","10.1002/macp.202300241","Engineering"],
[2023,"Effect of overlap design on the impact characteristics of piecewise integrated composite plates","H. Y. Hwang, M. Moktadir, A. Istiak","Composites Research","10.7234/composres.2023.36.1.025","Engineering"]
];
const projects = [
{
title:'Cartilage mechanics',group:'Biomechanics',area:'Osteoarthritis',summary:'How does cartilage on each side of the knee respond to the same enzymatic damage?',
cover:'knee',image:'section',alt:'Microscopy of an articular cartilage section from the 4M Lab research presentation',
text:['At the University of Louisiana at Lafayette, I paired indentation tests with Raman spectroscopy and polarized light microscopy to compare cartilage from the femur and tibia in bovine knees.','At the middle enzyme concentration, the elastic modulus of tibial cartilage was 75% below its control value. In femoral cartilage it was 37% below control. At the highest concentration, both tissues showed similar mechanical impairment.','In a companion experiment, we tested how the order of damage mattered. The greatest loss of load-bearing capacity occurred when enzymatic degradation preceded a focal defect.'],
tools:'Indentation · Raman spectroscopy · Histology',papers:[0,1]
},
{
title:'Human muscle mechanics',group:'Biomechanics',area:'Clinical research',summary:'Measuring force and length during muscle transfer surgery at Mayo Clinic.',
cover:'muscle',text:['How much force can a transferred muscle produce at a particular length? At Mayo Clinic’s Motion Analysis Laboratory, I work with orthopedic surgeons to measure force and length in the gracilis muscle during transfer surgery.','I operate a LabVIEW system that records muscle strength in real time. I use OpenSim and MATLAB to model active force for individual patients and am developing a motor control task for repeatable measurement of upper limb strength.','This work is part of a VA-funded collaboration with Shirley Ryan AbilityLab.'],tools:'LabVIEW · OpenSim · MATLAB',papers:[]
},
{
title:'Low-cost 3D bioprinting',group:'Engineering',area:'Biomedical design',summary:'Converting a desktop filament printer into a dual-nozzle system for printing hydrogel scaffolds.',
cover:'printer',image:'bioprinter',alt:'Peristaltic pump, tubing and extruder on the converted printer',
text:['I led the design and validation of a printer conversion with an undergraduate capstone team. We replaced the filament delivery mechanism with a peristaltic pump that moves bioink through tubing to the print head.','I modeled flow and shear stress in ANSYS Fluent and characterized the inks with oscillatory rheometry. The prototype printed well-defined scaffold patterns using hydrogels of different viscosities.'],tools:'ANSYS Fluent · Rheometry · Additive manufacturing',papers:[4]
},
{
title:'Modeling cartilage under load',group:'Biomechanics',area:'Computational mechanics',summary:'Connecting indentation measurements to predictions of deformation inside cartilage.',
cover:'model',image:'model',alt:'Comparison of finite element stress distributions for control and degraded cartilage',
text:['I calibrated hyperelastic constitutive models against measured stress–strain curves from healthy and degraded articular cartilage. The second-order reduced polynomial and van der Waals models gave the closest fits.','In a collaborative multiscale study, we modeled how the distribution of collagen fibers and cells changes with tissue depth. We tested predictions against independent indentation and compression measurements before examining deformation around individual cells.'],tools:'Abaqus · Constitutive modeling · Parameter fitting',papers:[5,2]
},
{
title:'Heat-releasable adhesives',group:'Engineering',area:'Smart materials',summary:'Reinforcing epoxy with shape memory fibers so a strong joint can come apart when heated.',
cover:'fibers',image:'winder',alt:'Laboratory winding apparatus for collecting shape memory polymer fibers',
text:['At Andong National University, I studied how to hold dissimilar materials together in service while still allowing them to separate for repair or recycling.','I fabricated shape memory polymer fibers, embedded them in epoxy joints and tested the joints in lap shear. Our strongest composite joint achieved 25% higher adhesion strength than a conventional joint at room temperature. At elevated temperature, strength fell to 50% below that of the conventional joint.'],tools:'Digital image correlation · DMA · Lap shear testing',papers:[6,7]
},
{
title:'Imaging',group:'Biomechanics',area:'Biomaterials',summary:'Combining microscopy and mechanical testing to study how cartilage responds to enzyme exposure.',
cover:'cells',image:'cells',alt:'Green fluorescence micrograph showing cells in cartilage',
text:['I use microscopy to examine cartilage cells and the tissue that surrounds them. In a study of 80 cartilage specimens from eight bovine knees, we tested how COMP and TIMP-3 affected tissue exposed to cartilage-degrading enzymes.','We combined mechanical tests with stained tissue sections. TIMP-3 improved dynamic stiffness relative to the enzyme-only group. These findings describe tissue tested in the laboratory and do not establish clinical efficacy.'],tools:'Dynamic loading · Compression · Histology',papers:[3]
},
{
title:'Impact-resistant composites',group:'Engineering',area:'Structural testing',summary:'Investigating how overlap geometry changes the way composite plates fail under impact.',
cover:'impact',text:['In a study of piecewise integrated composite plates, we varied the overlap between adjacent pieces of carbon prepreg. I contributed to the fabrication and impact testing of composite panels.','Following ASTM D7136, we compared impact responses across designs. The overlap changed how the plates failed, how much energy they absorbed and the shape of the impact load curve.'],tools:'Composite fabrication · ASTM D7136 · Failure analysis',papers:[8]
}
];
projects[6].image='impact';projects[6].alt='Impact damage in a composite test panel';
projects[2].resource=['Bioprinter CAD files on OSF','https://doi.org/10.17605/OSF.IO/3RBX6'];
projects.push(
{title:'Nano-inhibitor',area:'Doctoral research',group:'Biomechanics',cover:'fluorescence',image:'nano-inhibitor',alt:'Red fluorescence micrograph of cartilage with a scale bar from 0 to 500 micrometers',summary:'Studying how nanoscale carriers deliver protease inhibitors into articular cartilage.',text:['My doctoral work explored whether nanoscale carriers could deliver protease inhibitors into cartilage. I used spectroscopy to characterize the carriers and confocal microscopy to examine their distribution.','Mechanical testing and histology let me compare changes in tissue composition with changes in stiffness.'],tools:'Confocal microscopy · FTIR · NMR',papers:[]},
{title:'Collagen image analysis',area:'Machine learning',group:'Biomechanics',cover:'cnn',image:'cnn',alt:'Neural network diagram for classifying histology images',summary:'Using tissue images to quantify changes in collagen organization.',text:['I adapted a ResNet-based convolutional neural network to analyze cartilage histology. I compared image-based measures of collagen organization with FTIR and Raman spectroscopy.'],tools:'Python · ResNet · Histology',papers:[]},
{title:'Soybean hull filament',area:'Additive manufacturing',group:'Engineering',cover:'filament',image:'filament',alt:'Extrusion equipment and material characterization images',summary:'Testing a plant-derived filler for polyethylene 3D printing filament.',text:['At Andong National University I examined whether a blend of soybean hull powder and polyethylene could be extruded into printable filament. I fabricated test specimens and assessed printability.'],tools:'Extrusion · AutoCAD · Mechanical testing',papers:[]},
{title:'Lightweight laminate design',area:'Structural design',group:'Engineering',cover:'laminate',summary:'Comparing composite stacking sequences for weight, deflection and failure risk.',text:['I developed a calculation tool for a multilayer composite bar. It evaluates how ply orientation and layer count affect maximum deflection and the Tsai–Hill failure index.'],tools:'Composite mechanics · Optimization',papers:[],resource:['Request the design code','mailto:asif.istiak14@gmail.com?subject=Laminate%20design%20code']},
{title:'Bearing fault detection',area:'Vibration analysis',group:'Engineering',cover:'bearing',image:'bearing',alt:'Motor and bearing vibration test rig at BUET',summary:'Identifying internal damage in a rolling element bearing from its vibration signal.',text:['For my undergraduate thesis at BUET, I designed and built a test rig for an SKF 6203 bearing. I acquired MEMS accelerometer signals and used frequency-domain analysis to identify signs of internal damage.'],tools:'MEMS · LabVIEW · MATLAB · SolidWorks',papers:[]},
);
