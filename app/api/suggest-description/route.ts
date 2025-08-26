import { NextRequest, NextResponse } from 'next/server';
import { getDeviceTypeFromName } from '@/lib/device-utils';

export async function POST(request: NextRequest) {
  try {
    const { name, ip, room } = await request.json();

    if (!name) {
      return NextResponse.json(
        { error: 'Device name is required' },
        { status: 400 }
      );
    }

    // Generate a smart description based on device name and context
    const deviceType = getDeviceTypeFromName(name);
    const suggestions = generateSmartDescription(name, deviceType, ip, room);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({
      description: suggestions,
    });
  } catch (error) {
    console.error('Error generating description:', error);
    return NextResponse.json(
      { error: 'Failed to generate description' },
      { status: 500 }
    );
  }
}

function generateSmartDescription(name: string, deviceType: string, ip?: string, room?: string): string {
  const lowerName = name.toLowerCase();
  
  // Router suggestions
  if (lowerName.includes('router')) {
    const purposes = [
      'Primary network router handling internet connectivity and routing services',
      'Core network router managing traffic between network segments',
      'Main gateway router providing internet access and network routing',
      'Enterprise router handling WAN connectivity and internal traffic management',
    ];
    return purposes[Math.floor(Math.random() * purposes.length)] + 
           (room ? ` located in ${room}` : '') +
           (ip ? `. Configured with IP address ${ip} for network management.` : '.');
  }
  
  // Switch suggestions
  if (lowerName.includes('switch')) {
    const portCount = lowerName.includes('24') ? '24' : lowerName.includes('48') ? '48' : '24';
    const purposes = [
      `${portCount}-port managed switch for network distribution and connectivity`,
      `Layer 2 switch providing ${portCount} ports for device connectivity`,
      `Managed Ethernet switch with ${portCount} ports for local network expansion`,
      `Network switch offering ${portCount} ports with VLAN and QoS capabilities`,
    ];
    return purposes[Math.floor(Math.random() * purposes.length)] +
           (room ? ` deployed in ${room}` : '') +
           (ip ? `. Management interface accessible at ${ip}.` : '.');
  }
  
  // Access Point suggestions
  if (lowerName.includes('ap') || lowerName.includes('access')) {
    const purposes = [
      'Wireless access point providing WiFi coverage and connectivity',
      '802.11ac access point delivering high-speed wireless network access',
      'Dual-band wireless access point supporting multiple concurrent users',
      'Enterprise-grade access point with advanced WiFi capabilities',
    ];
    return purposes[Math.floor(Math.random() * purposes.length)] +
           (room ? ` serving ${room} area` : '') +
           (ip ? `. Web interface available at ${ip} for configuration.` : '.');
  }
  
  // Server suggestions
  if (lowerName.includes('server')) {
    const purposes = [
      'Network server providing critical infrastructure services',
      'Application server hosting business-critical applications',
      'File server managing document storage and sharing',
      'Database server handling data management and storage',
    ];
    return purposes[Math.floor(Math.random() * purposes.length)] +
           (room ? ` housed in ${room}` : '') +
           (ip ? `. Server accessible via ${ip} for administration.` : '.');
  }
  
  // Firewall suggestions
  if (lowerName.includes('firewall')) {
    const purposes = [
      'Network security appliance providing firewall and threat protection',
      'Enterprise firewall managing network security policies',
      'Next-generation firewall with advanced threat detection capabilities',
      'Security gateway protecting internal network from external threats',
    ];
    return purposes[Math.floor(Math.random() * purposes.length)] +
           (room ? ` positioned in ${room}` : '') +
           (ip ? `. Management console accessible at ${ip}.` : '.');
  }
  
  // Printer suggestions
  if (lowerName.includes('printer')) {
    const purposes = [
      'Network-connected printer for office document printing services',
      'Multi-function printer with print, scan, and copy capabilities',
      'Laser printer providing high-quality document output',
      'Enterprise printer supporting large-volume printing requirements',
    ];
    return purposes[Math.floor(Math.random() * purposes.length)] +
           (room ? ` installed in ${room}` : '') +
           (ip ? `. Print server interface at ${ip} for job management.` : '.');
  }
  
  // Camera suggestions
  if (lowerName.includes('camera')) {
    const purposes = [
      'IP security camera providing video surveillance monitoring',
      'Network camera for security and monitoring purposes',
      'High-definition surveillance camera with remote access capabilities',
      'Security camera offering 24/7 monitoring and recording',
    ];
    return purposes[Math.floor(Math.random() * purposes.length)] +
           (room ? ` monitoring ${room}` : '') +
           (ip ? `. Camera interface accessible at ${ip} for configuration.` : '.');
  }
  
  // Phone suggestions
  if (lowerName.includes('phone')) {
    const purposes = [
      'VoIP phone providing network-based voice communication',
      'IP telephone with advanced calling features',
      'Network phone supporting SIP protocol for voice services',
      'Digital phone with HD voice and conference capabilities',
    ];
    return purposes[Math.floor(Math.random() * purposes.length)] +
           (room ? ` deployed in ${room}` : '') +
           (ip ? `. Phone configuration accessible via ${ip}.` : '.');
  }
  
  // Generic network device
  const genericPurposes = [
    `${deviceType} providing specialized network services and functionality`,
    `Network appliance delivering essential infrastructure capabilities`,
    `Managed network device supporting business operations`,
    `Network equipment contributing to overall infrastructure stability`,
  ];
  
  return genericPurposes[Math.floor(Math.random() * genericPurposes.length)] +
         (room ? ` located in ${room}` : '') +
         (ip ? `. Device management interface available at ${ip}.` : '.');
}