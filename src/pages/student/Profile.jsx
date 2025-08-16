import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AvatarFallback, AvatarImage } from '@radix-ui/react-avatar';
import { DialogTrigger } from '@radix-ui/react-dialog';
import { Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import React, { useEffect, useState } from 'react';
import Course from './Course';
import { useLoadUserQuery, useUpdateUserMutation } from '@/features/api/authApi';
import { toast } from 'sonner';

const Profile = () => {
    const [name, setName] = useState("");
    const [profilePhoto, setProfilePhoto] = useState("");

    const { data, isLoading, refetch } = useLoadUserQuery();
    const [
        updateUser,
        { data: updateUserData, isLoading: updateUserIsLoading, isError: updateUserIsError, error: updateUserError, isSuccess: updateUserIsSuccess }
    ] = useUpdateUserMutation();

    useEffect(() => {
        if (updateUserIsSuccess) {
            refetch();
            toast.success(updateUserData?.message || "Profile Updated");
        }

        if (updateUserIsError) {
            toast.error(updateUserError?.data?.message || "Some Error Occurred");
        }
    }, [updateUserError, updateUserData, updateUserIsSuccess, updateUserIsError]);

    const onChangeHandler = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setProfilePhoto(file);
        }
    };

    if (isLoading) return <h1>Profile Loading...</h1>;

    const { user } = data;

    const updateUserHandler = async () => {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("profilePhoto", profilePhoto);
        await updateUser(formData);
    };

    return (
        <div className="max-w-4xl mx-auto px-6 my-24">
            <h1 className="font-bold text-3xl text-center md:text-left mb-8 tracking-tight">Profile</h1>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-md">
                <div className="flex flex-col items-center">
                    {isLoading ? (
                        <Skeleton className="h-28 w-28 md:h-36 md:w-36 mb-4 rounded-full" />
                    ) : (
                        <Avatar className="h-28 w-28 md:h-36 md:w-36 mb-4 ring-4 ring-blue-500 ring-offset-2">
                            <AvatarImage src={user.photoURL || ""} alt="@shadcn" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                    )}
                </div>

                <div className="flex-1 space-y-4">
                    {isLoading ? (
                        <>
                            <Skeleton className="h-6 w-40" />
                            <Skeleton className="h-6 w-56" />
                            <Skeleton className="h-6 w-32" />
                            <Skeleton className="h-10 w-28 mt-4" />
                        </>
                    ) : (
                        <>
                            <div>
                                <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                                    Name:
                                    <span className="font-normal text-gray-700 dark:text-gray-300"> {user.name}</span>
                                </h2>
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                                    Email:
                                    <span className="font-normal text-gray-700 dark:text-gray-300"> {user.email}</span>
                                </h2>
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                                    Role:
                                    <span className="font-normal text-gray-700 dark:text-gray-300"> {user.role.toUpperCase()}</span>
                                </h2>
                            </div>

                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button size="sm" className="mt-4">
                                        Edit Profile
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-md">
                                    <DialogHeader>
                                        <DialogTitle className="text-lg font-semibold">Edit Profile</DialogTitle>
                                        <DialogDescription>Make changes to your profile here. Click save when you’re done.</DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="name" className="text-right">
                                                Name
                                            </Label>
                                            <Input
                                                id="name"
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="Your Name"
                                                className="col-span-3"
                                            />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="photo" className="text-right">
                                                Profile Photo
                                            </Label>
                                            <Input id="photo" type="file" onChange={onChangeHandler} accept="image/*" className="col-span-3" />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button disabled={updateUserIsLoading} onClick={updateUserHandler}>
                                            {updateUserIsLoading ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
                                                </>
                                            ) : (
                                                "Save Changes"
                                            )}
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </>
                    )}
                </div>
            </div>

            <div className="my-5">
                <h1 className="font-medium text-lg mb-4">Courses you're enrolled in</h1>

                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {[...Array(3)].map((_, i) => (
                            <Skeleton key={i} className="h-40 w-full rounded-xl" />
                        ))}
                    </div>
                ) : user.enrolledCourses.length === 0 ? (
                    <div className="p-6 text-center text-gray-500 border-2 border-dashed rounded-lg">
                        You haven't enrolled in any courses yet.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {user.enrolledCourses.map((course) => (
                            <Course course={course} key={course._id} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
