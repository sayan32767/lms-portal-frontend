import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import React from 'react'

function Course() {
    return (
        <Card className="overflow-hidden rounded-lg dark:bg-gray-800 bg-white shadow-lg transform transition-transform duration-300 hover:scale-105">
            <div className="relative">
                <img
                    src="https://img-c.udemycdn.com/course/750x422/3873464_403c_3.jpg"
                    alt="course"
                    className="w-full h-36 object-cover object-center rounded-t-lg"
                />
            </div>
            <CardContent className="px-5 py-4 space-y-3">
                <h1 className="hover:underline font-bold text-lg truncate">
                    Nextjs Complete Course
                </h1>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8 rounded-full">
                            <AvatarImage src="https://github.com/shadcn.png" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <h1 className="font-medium text-sm">MERN STACK</h1>
                    </div>
                    <Badge className="bg-blue-600 text-white px-2 py-1 text-xs rounded-full">
                        Advanced
                    </Badge>
                </div>

                <div className="text-lg font-bold">
                    <span>$499</span>
                </div>
            </CardContent>
        </Card>

    )
}

export default Course