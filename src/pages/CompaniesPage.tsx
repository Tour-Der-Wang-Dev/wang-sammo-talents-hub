import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Building2, Users, Star } from 'lucide-react';

const companiesData = [
  {
    id: 1,
    name: 'โรงแรมสามหมอ รีสอร์ท',
    category: 'การโรงแร��',
    location: 'อำเภอวังสามหมอ',
    employees: '50-100',
    rating: 4.5,
    description: 'โรงแรมและรีสอร์ทชั้นนำในพื้นที่วังสามหมอ เน้นการบริการที่เป็นมิตรกับสิ่งแวดล้อม',
    openPositions: 8,
    logo: '/placeholder.svg'
  },
  {
    id: 2,
    name: 'ร้านอาหารพื้นเมือง สามหมอ',
    category: 'อาหารและเครื่องดื่ม',
    location: 'ตลาดวังสามหมอ',
    employees: '10-25',
    rating: 4.2,
    description: 'ร้านอาหารพื้นเมืองที่มีชื่อเสียง เสิร์ฟอาหารไทยแท้รสชาติดั้งเดิม',
    openPositions: 3,
    logo: '/placeholder.svg'
  },
  {
    id: 3,
    name: 'วังสามหมอ ทัวร์ แอนด์ ทราเวล',
    category: 'ท่องเที่ยว',
    location: 'ศูนย์กลางวังสามหมอ',
    employees: '25-50',
    rating: 4.7,
    description: 'บริษัทท่องเที่ยวที่ให้บร��การครบวงจร ตั้งแต่แพ็กเกจทัวร์ไปจนถึงการเดินทาง',
    openPositions: 5,
    logo: '/placeholder.svg'
  },
  {
    id: 4,
    name: 'สปาและเวลเนส สามหมอ',
    category: 'สุขภาพและความงาม',
    location: 'อำเภอวังสามหมอ',
    employees: '15-30',
    rating: 4.3,
    description: 'ศูนย์สปาและเวลเนสที่ให้บริการการดูแลสุขภาพและความงามแบบองค์รวม',
    openPositions: 4,
    logo: '/placeholder.svg'
  },
  {
    id: 5,
    name: 'วังสามหมอ เซ็นเตอร์',
    category: 'ค้าปลีก',
    location: 'ศูนย์การค้าวังสามหมอ',
    employees: '100+',
    rating: 4.1,
    description: 'ศูนย์การค้าใหญ่ที่สุดในพื้นที่ รวบรวมร้านค้าและบริการต่างๆ',
    openPositions: 12,
    logo: '/placeholder.svg'
  },
  {
    id: 6,
    name: 'ฟาร์มออร์แกนิค สามหมอ',
    category: 'เก��ตรกรรม',
    location: 'ชานเมืองวังสามหมอ',
    employees: '20-40',
    rating: 4.6,
    description: 'ฟาร์มเกษตรอินทรีย์ที่ผลิตสินค้าเกษตรคุณภาพสูงและปลอดภัย',
    openPositions: 6,
    logo: '/placeholder.svg'
  }
];

const CompaniesPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="banner-gradient text-white py-8 md:py-12 relative overflow-hidden">
        <div className="thai-pattern absolute inset-0 opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-prompt text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
              บริษัทและนายจ้างในวังสามหมอ
            </h1>
            <p className="text-sm md:text-base lg:text-lg opacity-90 mb-6">
              ค้นพบบริษัทชั้นนำในพื้นที่วังสามหมอที่มีโอกาสการงานที่ดี
            </p>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-prompt text-xl md:text-2xl font-bold">
              บริษัทที่ร่วมกับเรา ({companiesData.length} บริษัท)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companiesData.map((company) => (
              <Card key={company.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-3">
                    <img 
                      src={company.logo} 
                      alt={`${company.name} logo`}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <CardTitle className="font-prompt text-lg text-gray-900 mb-1">
                        {company.name}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                        <Building2 className="w-4 h-4" />
                        <span>{company.category}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{company.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{company.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-sarabun text-sm text-gray-600 mb-4">
                    {company.description}
                  </CardDescription>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Users className="w-4 h-4" />
                      <span>{company.employees} คน</span>
                    </div>
                    <Badge variant="secondary" className="font-prompt">
                      {company.openPositions} ตำแหน่งงาน
                    </Badge>
                  </div>
                  
                  <Button className="w-full font-prompt bg-wang-orange hover:bg-orange-600">
                    ดูตำแหน่งงาน
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-prompt text-xl md:text-2xl font-bold mb-3">
              บริษัทของคุณต้องการสมัครร่วมกับเรา?
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto font-sarabun">
              เข้าร่วมเครือข่ายนายจ้างในวังสามหมอ เพื่อเข้าถึงผู้สมัครงานที่มีคุณภาพ
            </p>
            <Button className="bg-wang-blue hover:bg-blue-700 text-white font-prompt py-3 px-6">
              สมัครเป็นพาร์ทเนอร์
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CompaniesPage;
