import SearchIcon from '@mui/icons-material/Search';
import { useEffect, useState } from 'react';
import { axios } from '../../api';
import { Input } from '../../components/input/Input';
import { Image } from '../../components/image';
import { Text } from '../../components/text';
import { Button } from '../../components/button/Button';
import { useNavigate } from 'react-router-dom';
import { Pagination } from '../../components/pagination/Pagination';
import { useDisclosure } from '../../hooks/useDisclosure';
import { EmptyState } from '../../components/emptyState/EmptyState';
import { Spinner } from '../../components/spinner';

export const SearchBar = () => {
  const [searchResult, setSearchResult] = useState({
    products: [],
    totalCount: 0,
    totalPages: 0,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchPage, setSearchPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const handleChangePage = (event, page) => {
    setSearchPage(page);
  };

  const { ref: wrapperRef, isOpen, open } = useDisclosure();

  useEffect(() => {
    setSearchPage(1);
  }, [searchQuery]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResult({ products: [], totalPages: 0, totalCount: 0 });
      setIsLoading(false);
      return;
    }
    let isCancelled = false;

    const getSearchResults = async () => {
      try {
        const res = await axios.get(
          `/search?query=${encodeURIComponent(
            searchQuery
          )}&limit=5&page=${searchPage}`
        );
        if (res.data && !isCancelled) setSearchResult(res.data);
      } catch (err) {
        if (!isCancelled) console.error(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    const timer = setTimeout(() => {
      getSearchResults();
    }, 350);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [searchPage, searchQuery]);

  return (
    <div ref={wrapperRef}>
      <Input
        icon={<SearchIcon />}
        placeholder={'Search...'}
        value={searchQuery}
        className='relative'
        onChange={(e) => setSearchQuery(e.target.value)}
        onFocus={() => open()}
      />
      {isOpen && (
        <div className='absolute flex flex-col top-16 md:w-1/3 w-3/4 h-[340px] bg-white rounded-lg px-3 py-1 shadow-lg border border-blue-200'>
          {isLoading ? (
            <div className='flex w-full h-full items-center justify-center'>
              <Spinner />
            </div>
          ) : searchResult?.products?.length > 0 ? (
            <div className='flex flex-col h-full justify-between pb-2'>
              <div className=' flex flex-col gap-2'>
                <Text size='text-sm'>
                  Results:{' '}
                  <span className='font-medium text-base'>
                    {searchResult?.totalCount || 0}
                  </span>
                </Text>
                {searchResult.products.map((prod) => {
                  return (
                    <div
                      className='border-b flex items-center justify-between -mx-3 p-1'
                      key={prod._id}
                    >
                      <div className='flex items-center gap-3'>
                        <Image
                          src={
                            prod?.productImage ||
                            prod?.options?.[0]?.variantImage
                          }
                          className={'w-8 h-8 object-contain'}
                        />
                        <Text
                          text={`${prod?.brand?.brand} ${prod?.title}`}
                          size='text-sm'
                          font='font-medium'
                          className='text-middle capitalize'
                        />
                      </div>
                      <Button
                        name={'view'}
                        padding='5px 30px'
                        onClick={() => {
                          navigate(`/view-product/${prod._id}`);
                          setSearchQuery('');
                          setSearchResult({
                            products: [],
                            totalCount: 0,
                            totalPages: 0,
                          });
                        }}
                      />
                    </div>
                  );
                })}
              </div>
              <div className='flex justify-center'>
                <Pagination
                  pages={searchResult.totalPages}
                  onChange={handleChangePage}
                  page={searchPage}
                />
              </div>
            </div>
          ) : (
            <EmptyState
              imgClasses={'w-1/4'}
              text={'No results found'}
              height={'h-full'}
            />
          )}
        </div>
      )}
    </div>
  );
};
