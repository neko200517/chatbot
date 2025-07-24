import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react";

interface SettingsDialogProps {
  aiNameInput: string;
  setAiNameInput: (v: string) => void;
  userNameInput: string;
  setUserNameInput: (v: string) => void;
  setAiName: (v: string) => void;
  setUserName: (v: string) => void;
}

const SettingsDialog: React.FC<SettingsDialogProps> = ({
  aiNameInput,
  setAiNameInput,
  userNameInput,
  setUserNameInput,
  setAiName,
  setUserName,
}) => (
  <Dialog>
    <DialogTrigger asChild>
      <Button
        className="rounded border border-white bg-[#06C755] px-2 py-1 text-xs text-white transition-colors duration-150 hover:border-[#06C755] hover:bg-white hover:text-[#06C755] focus:ring-2 focus:ring-white focus:ring-offset-2 focus:outline-none"
        aria-label="設定"
      >
        設定
      </Button>
    </DialogTrigger>
    <DialogContent>
      <DialogTitle>ユーザー設定</DialogTitle>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setAiName(aiNameInput);
          setUserName(userNameInput);
        }}
      >
        <div className="mb-3">
          <Label className="mb-1 block text-sm font-medium">AIの名前</Label>
          <Input
            className="mb-1 w-full rounded border px-3 py-2"
            value={aiNameInput}
            onChange={(e) => setAiNameInput(e.target.value)}
            placeholder="AIの名前"
          />
        </div>
        <div className="mb-3">
          <Label className="mb-1 block text-sm font-medium">
            ユーザーの名前
          </Label>
          <Input
            className="mb-1 w-full rounded border px-3 py-2"
            value={userNameInput}
            onChange={(e) => setUserNameInput(e.target.value)}
            placeholder="ユーザーの名前"
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              type="button"
              variant="secondary"
              className="rounded bg-gray-200 px-4 py-2"
            >
              キャンセル
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              type="submit"
              className="rounded bg-[#06C755] px-4 py-2 text-white"
            >
              保存
            </Button>
          </DialogClose>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
);

export default SettingsDialog;
