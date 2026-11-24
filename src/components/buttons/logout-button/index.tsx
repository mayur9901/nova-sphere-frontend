import { api } from "@/api/api";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useAppDispatch } from "@/store/hooks";
import { clearUser } from "@/store/slices/user.slice";
import { pageRoutes } from "@/utils/constants/routes";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const LogoutButton = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const res: any = await api.auth.logout({});
      dispatch(clearUser());
      router.push(pageRoutes.auth.login);
      router.refresh();
      toast.success(res?.data?.message || "Logout successful.");
    } catch (error: any) {
      toast.error(error?.message || "Logout failed.");
    }
  };

  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700">
              Logout
            </Button>
          }
        />

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              Do you wnat to logout?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogAction variant={"destructive"} onClick={handleLogout}>
              Yes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default LogoutButton;
