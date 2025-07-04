import { fetchAccountAPI } from '@/services/api';
import { Children, createContext, useContext, useEffect, useState } from 'react';
import { ScaleLoader } from 'react-spinners';

interface IAppContext {
  isAuthenticated: boolean;
  setIsAuthenticated: (v: boolean) => void;
  user: IUser | null;
  setUser: (v: IUser | null) => void;
  isLoading: boolean;
  setIsLoading: (v: boolean) => void;
  totalBook: number;
  setTotalBook: (v: number) => void;
  children: string[];
  setChildren: (v: string[]) => void;
}

const CurrentAppContext = createContext<IAppContext | null>(null);

type TProp = {
  children: React.ReactNode;
};

export const AppProvider = (props: TProp) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [totalBook, setTotalBook] = useState<number>(0);
  const [children, setChildren] = useState<string[]>([]);

  useEffect(() => {
    const fetchAccount = async () => {
      const res = await fetchAccountAPI();
      if (res.data) {
        const { email, _id, name, phone, role, avatar } = res.data.user;
        if (res.data.user.children) {
          const children = res.data.user.children;
          setChildren(children);
        }
        setUser({ email, _id, name, phone, role, avatar });
        setIsAuthenticated(true);
      }
      setIsLoading(false);
      //   setTimeout(() => {
      //     setIsLoading(false);
      //   }, 3000);
    };

    // const cartStorage = localStorage.getItem('carts');
    // const listCarts = JSON.parse(cartStorage!) as ICart[];
    // setCarts(listCarts);

    fetchAccount();
  }, []);
  return (
    <>
      {isLoading == false ? (
        <CurrentAppContext.Provider
          value={{
            isAuthenticated,
            user,
            setIsAuthenticated,
            setUser,
            isLoading,
            setIsLoading,
            children,
            setChildren,
            totalBook,
            setTotalBook,
          }}
        >
          {props.children}
        </CurrentAppContext.Provider>
      ) : (
        <div
          style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
        >
          <ScaleLoader />
        </div>
      )}
    </>
  );
};

export const useCurrentApp = () => {
  const currentAppContext = useContext(CurrentAppContext);

  if (!currentAppContext) {
    throw new Error('useCurrentApp has to be used within <CurrentAppContext.Provider>');
  }

  return currentAppContext;
};
