import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Target, Heart, Users, Award, Briefcase } from 'lucide-react';

const teamMembers = [
  {
    id: 1,
    name: 'สมชาย วังสามหมอ',
    position: 'ผู้ก่อตั้งและผู้อำนวยการ',
    image: '/placeholder.svg',
    description: 'มีประสบการณ์ในการพัฒนาท้องถิ่นมากกว่า 15 ปี'
  },
  {
    id: 2,
    name: 'สุดา นวัตกรรม',
    position: 'หัวหน้าแผนกเทคโนโลยี',
    image: '/placeholder.svg',
    description: 'ผู้เชี่ยวชาญด้านเทคโนโลยีสารสนเทศและการพัฒนาระบบ'
  },
  {
    id: 3,
    name: 'วิชัย บริการ',
    position: 'หัวหน้าแผนกลูกค้าสัมพันธ์',
    image: '/placeholder.svg',
    description: 'เชี่ยวชาญด้านการบริการลูกค้าและการพัฒนาธุรกิจ'
  }
];

const stats = [
  { icon: Briefcase, label: 'ตำแหน่งงาน', value: '500+' },
  { icon: Users, label: 'ผู้ใช้งาน', value: '2,000+' },
  { icon: Award, label: 'บริษัทพาร์ทเนอร์', value: '50+' },
  { icon: Heart, label: 'อัตราความพึงพอใจ', value: '95%' }
];

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="banner-gradient text-white py-8 md:py-12 relative overflow-hidden">
        <div className="thai-pattern absolute inset-0 opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-prompt text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
              เกี่ยวกับ ที่นี่ วังสามหมอ
            </h1>
            <p className="text-sm md:text-base lg:text-lg opacity-90 mb-6">
              แพลตฟอร์มหางานออนไลน์ที่ถูกสร้างขึ้นเพื่อเชื่อมโยงผู้หางานกับนายจ้างในพื้นที่วังสามหมอ
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-l-4 border-wang-orange">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-6 h-6 text-wang-orange" />
                  <CardTitle className="font-prompt text-xl">พันธกิจ</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-sarabun text-gray-600 leading-relaxed">
                  เราทุ่มเทเพื่อสร้างสะพานเชื่อมระหว่างผู้หางานที่มีความสามารถกับนายจ้างที่มีคุณภาพในพื้นที่วังสามหมอ 
                  โดยการให้บริการแพลตฟอร์มที่ใช้งานง่าย มีประสิทธิภาพ และเข้าถึงได้สำหรับทุกคน
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-wang-blue">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-6 h-6 text-wang-blue" />
                  <CardTitle className="font-prompt text-xl">วิสัยทัศน์</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-sarabun text-gray-600 leading-relaxed">
                  เป็นแพลตฟอร์มหางานอันดับหนึ่งในภูมิภาค ที่ช่วยส่งเสริมการพัฒนาเศรษฐกิจท้องถิ่น 
                  สร้างโอกาสในการทำงานที่ดี และยกระดับคุณภาพชีวิตของคนในชุมชนวังสามหมอ
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="font-prompt text-2xl md:text-3xl font-bold text-center mb-8">
            ผลงานของเรา
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-wang-orange" />
                  <div className="font-prompt text-2xl font-bold text-wang-blue mb-1">
                    {stat.value}
                  </div>
                  <div className="font-sarabun text-sm text-gray-600">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-prompt text-2xl md:text-3xl font-bold text-center mb-8">
              เรื่องราวของเรา
            </h2>
            <div className="prose prose-lg max-w-none font-sarabun text-gray-600">
              <p className="mb-6">
                "ที่นี่ วังสามหมอ" เกิดขึ้นจากการตระหนักเห็นปัญหาการขาดแคลนข้อมูลเกี่ยวกับโอกาสการทำงาน
                ในพื้นที่วังสามหมอ ผู้คนต้องเดินทางไปหางานในเมืองใหญ่ ทำให้เศรษฐกิจท้องถิ่นขาดแรงงานที่มีคุณภาพ
              </p>
              <p className="mb-6">
                ด้วยความมุ่งมั่นที่จะพัฒนาชุมชน เราจึงสร้างแพลตฟอร์มนี้ขึ้นมาเพื่อเป็นศูนย์กลางข้อมูลการหางาน
                ที่ครอบคลุ���ทุกประเภทอาชีพในพื้นที่ ตั้งแต่งานในภาคการท่องเที่ยว การโรงแรม ร้านอาหาร 
                ไปจนถึงงานในภาคอุตสาหกรรมและบริการต่างๆ
              </p>
              <p>
                วันนี้เราภูมิใจที่ได้เป็นส่วนหนึ่งในการเชื่อมโยงผู้หางานกว่า 2,000 คนกับโอกาสการทำงานมากกว่า 500 ตำแหน่ง
                และยังคงมุ่งมั่นพัฒนาต่อไปเพื่อสร้างอนาคตที่ดีให้กับชุมชนวังสามหมอ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="font-prompt text-2xl md:text-3xl font-bold text-center mb-8">
            ทีมงานของเรา
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <Card key={member.id} className="text-center">
                <CardHeader>
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <CardTitle className="font-prompt text-lg">{member.name}</CardTitle>
                  <Badge variant="secondary" className="font-sarabun">
                    {member.position}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-sarabun">
                    {member.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-prompt text-2xl md:text-3xl font-bold mb-4">
              ติดต่อเรา
            </h2>
            <p className="font-sarabun text-gray-600 mb-6">
              หากคุณมีคำถามหรือต้องการความช่วยเหลือ อย่าลังเลที่จะติดต่อเรา
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" className="font-prompt">
                ส่งอีเมลถึงเรา
              </Button>
              <Button className="bg-wang-orange hover:bg-orange-600 font-prompt">
                โทรติดต่อ
              </Button>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-gray-500">
              <MapPin className="w-4 h-4" />
              <span className="font-sarabun">123 ถนนวังสามหมอ อำเภอวังสามหมอ จังหวัดอุดรธานี</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
