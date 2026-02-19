import { SettingsIcon, Plus } from "lucide-react";
import { useDispatch } from "react-redux";
import { Button } from "./ui/button";
import { openModal, openSettingsModal } from "../store/modalSlice";

const Navbar = () => {
  const dispatch = useDispatch();

  const handleCreateClick = () => {
    dispatch(openModal("col-1"));
  };

  const handleSettingsClick = () => {
    dispatch(openSettingsModal());
  };

  return (
    <div className="flex justify-between items-center px-6 py-4 border-b bg-blue-400 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900">NotJira</h1>

      <div className="flex gap-4 items-center">
        <Button
          variant="default"
          className="flex items-center gap-2"
          onClick={handleCreateClick}
        >
          <Plus size={18} />
          Create
        </Button>

        <Button variant="ghost" size="icon" onClick={handleSettingsClick}>
          <SettingsIcon size={20} />
        </Button>
      </div>
    </div>
  );
};

export default Navbar;
