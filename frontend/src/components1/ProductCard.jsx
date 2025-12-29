import { Box, Heading, HStack, VStack,IconButton, Image, Text,Input, Button, useDisclosure   } from "@chakra-ui/react"
import { useColorModeValue } from "../components/ui/color-mode";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useProductStore } from "../store/product";
import { toaster } from "../components/ui/toaster";
import { Dialog } from "@chakra-ui/react"
import { useState } from "react";


const ProductCard = ({product}) => {

    const [updatedProduct,setUpdatedProduct] = useState(product);
    const textColor = useColorModeValue('gray.600',"gray.200");
    const bgColor = useColorModeValue('white',"gray.800");
    const {deleteProduct} = useProductStore();
    const {updateProduct} = useProductStore();
    const [open, setOpen] = useState(false);

    const handleDeleteProduct = async (pid) => {
       const {success,message} = await deleteProduct(pid);
        toaster.create({
                   title: success ? "Success" : "Error",
                   description: message,
                   type: success ? "success" : "error",
               });
            };
const handleUpdateProduct = async (pid, updatedProductData) => {
        const { success, message } = await updateProduct(pid, updatedProductData);
        if (success) {
            toaster.create({ title: "Success", description: message, type: "success" });
            setOpen(false); 
        } else {
            toaster.create({ title: "Error", description: message, type: "error" });
        }
    };
        return (
<Box
    shadow='lg'
    rounded='lg'
    overflow='hidden'
    transition='all 0.3s'
   _hover={
    open
      ? {}
      : { transform: "translateY(-5px)", shadow: "xl" }}
    bg = {bgColor}
    >

    <Image src={product.image} alt={product.name} w ='full' h = {48} objectFit = 'cover'/>
    <Box p = {4}>
       <Heading as = 'h3' size = 'md' mb = {2}>
        {product.name}
       </Heading>
        <Text fontSize = 'xl' fontWeight = 'bold' color = {textColor} mb = {4}>
        ${product.price}
        </Text>
<HStack gap={2}>
<Dialog.Root open = {open} onOpenChange = {(e) => setOpen(e.open)} lazyMount unmountOnExit>       
    <Dialog.Trigger asChild>
                    <IconButton colorPalette='blue' aria-label="Edit product" >
                        <FaEdit />
                    </IconButton>
        </Dialog.Trigger>

        <Dialog.Backdrop />
        <Dialog.Positioner>
                            <Dialog.Content>
                                <Dialog.CloseTrigger />
                                <Dialog.Header>
                                    <Dialog.Title>Update Product</Dialog.Title>
                                </Dialog.Header>

                                <Dialog.Body>
                                    <VStack gap={4}>
                                        <Input
                                            placeholder='Product Name'
                                            value={updatedProduct.name}
                                            onChange={(e) => setUpdatedProduct({ ...updatedProduct, name: e.target.value })}
                                        />
                                        <Input
                                            placeholder='Price'
                                            type="number"
                                            value={updatedProduct.price}
                                            onChange={(e) => setUpdatedProduct({ ...updatedProduct, price: e.target.value })}
                                        />
                                        <Input
                                            placeholder='Image URL'
                                            value={updatedProduct.image}
                                            onChange={(e) => setUpdatedProduct({ ...updatedProduct, image: e.target.value })}
                                        />
                                    </VStack>
                                </Dialog.Body>

                                <Dialog.Footer>
                                    <Button
                                        colorPalette='blue'
                                        onClick={() => handleUpdateProduct(product._id, updatedProduct)}
                                    >
                                        Update
                                    </Button>
                                    <Dialog.ActionTrigger asChild>
                                        <Button variant="outline">Cancel</Button>
                                    </Dialog.ActionTrigger>
                                </Dialog.Footer>
                            </Dialog.Content>
                        </Dialog.Positioner>
                    </Dialog.Root>
                    <IconButton colorPalette='red' aria-label="Delete product" onClick ={()=> handleDeleteProduct(product._id)}>
                        <MdDelete />
                    </IconButton>
                </HStack>
    </Box>
  

</Box>
    );
};  


export default ProductCard